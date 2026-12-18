<?php

namespace App\Services;

use App\Models\Activity;
use App\Models\Certificate;
use App\Models\Course;
use App\Models\Enrollment;
use App\Models\Enquiry;
use App\Models\Instructor;
use App\Models\User;
use Illuminate\Support\Carbon;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\DB;

class DashboardService
{
    /** @return array<string, mixed> */
    public function admin(string $range = '30d', ?string $from = null, ?string $to = null): array
    {
        [$start, $end, $range, $rangeLabel] = $this->resolveRange($range, $from, $to);
        $previousStart = $start->copy()->subSeconds(max(1, $end->diffInSeconds($start)));
        $previousEnd = $start->copy();

        $cacheKey = sprintf(
            'dashboard:admin:v2:%s:%s:%s',
            $range,
            $start->format('YmdHis'),
            $end->format('YmdHis')
        );

        return Cache::remember($cacheKey, now()->addMinutes(3), function () use ($start, $end, $previousStart, $previousEnd, $range, $rangeLabel) {
            $students = User::query()->where('role', 'student');
            $totalStudents = (clone $students)->count();
            $activeStudents = (clone $students)->where('is_active', true)->count();
            $inactiveStudents = $totalStudents - $activeStudents;
            $newStudentsInRange = (clone $students)->whereBetween('created_at', [$start, $end])->count();
            $newStudentsPrev = (clone $students)->whereBetween('created_at', [$previousStart, $previousEnd])->count();

            $totalCourses = Course::count();
            $publishedCourses = Course::published()->count();
            $totalTrainers = Instructor::count();
            $activeTrainers = Instructor::active()->count();

            $totalCertificates = Certificate::count();
            $activeCertificates = Certificate::where('status', 'active')->count();
            $revokedCertificates = Certificate::where('status', 'revoked')->count();
            $certificatesInRange = Certificate::whereBetween('created_at', [$start, $end])->count();
            $certificatesPrev = Certificate::whereBetween('created_at', [$previousStart, $previousEnd])->count();

            $totalEnrollments = Enrollment::count();
            $completedEnrollments = Enrollment::where('status', 'completed')->count();
            $enrollmentsInRange = Enrollment::whereBetween('created_at', [$start, $end])->count();
            $enrollmentsPrev = Enrollment::whereBetween('created_at', [$previousStart, $previousEnd])->count();
            $completionsInRange = Enrollment::where('status', 'completed')->whereBetween('updated_at', [$start, $end])->count();
            $completionsPrev = Enrollment::where('status', 'completed')->whereBetween('updated_at', [$previousStart, $previousEnd])->count();

            $newEnquiries = Enquiry::where('status', 'new')->count();
            $enquiriesInRange = Enquiry::whereBetween('created_at', [$start, $end])->count();
            $enquiriesPrev = Enquiry::whereBetween('created_at', [$previousStart, $previousEnd])->count();

            $completionRate = $totalEnrollments > 0
                ? round(($completedEnrollments / $totalEnrollments) * 100, 1)
                : 0.0;
            $completionRateInRangeBase = Enrollment::whereBetween('created_at', [$start, $end])->count();
            $completionRateInRange = $completionRateInRangeBase > 0
                ? round((Enrollment::where('status', 'completed')->whereBetween('created_at', [$start, $end])->count() / $completionRateInRangeBase) * 100, 1)
                : 0.0;
            $completionRatePrevBase = Enrollment::whereBetween('created_at', [$previousStart, $previousEnd])->count();
            $completionRatePrev = $completionRatePrevBase > 0
                ? round((Enrollment::where('status', 'completed')->whereBetween('created_at', [$previousStart, $previousEnd])->count() / $completionRatePrevBase) * 100, 1)
                : 0.0;

            $revenueInRange = $this->sumRevenueForEnrollments($start, $end);
            $revenuePrev = $this->sumRevenueForEnrollments($previousStart, $previousEnd);

            $coursePerformance = Course::query()
                ->select(['id', 'title', 'slug', 'category', 'instructor_id', 'rating', 'price'])
                ->with('instructor:id,name')
                ->withCount(['enrollments', 'certificates'])
                ->withAvg('enrollments as avg_progress', 'progress')
                ->orderByDesc('enrollments_count')
                ->take(8)
                ->get()
                ->map(fn (Course $c) => [
                    'id' => $c->id,
                    'title' => $c->title,
                    'slug' => $c->slug,
                    'category' => $c->category,
                    'instructor' => $c->instructor?->name,
                    'enrollments' => $c->enrollments_count,
                    'certificates' => $c->certificates_count,
                    'avgProgress' => round((float) ($c->avg_progress ?? 0), 1),
                    'rating' => (float) $c->rating,
                    'revenue' => round($this->priceToNumber($c->price) * $c->enrollments_count, 2),
                ])->values()->all();

            $latestEnrollments = Enrollment::query()
                ->select(['id', 'user_id', 'course_id', 'progress', 'status', 'created_at'])
                ->with(['user:id,name,email,avatar', 'course:id,title,slug'])
                ->latest('created_at')
                ->take(6)
                ->get()
                ->map(fn (Enrollment $e) => [
                    'id' => $e->id,
                    'student' => $e->user?->name ?? 'Deleted user',
                    'email' => $e->user?->email,
                    'course' => $e->course?->title ?? 'Deleted course',
                    'progress' => $e->progress,
                    'status' => $e->status,
                    'createdAt' => $e->created_at?->toIso8601String(),
                ])
                ->values()
                ->all();

            $latestEnquiries = Enquiry::query()
                ->select(['id', 'name', 'program', 'status', 'created_at'])
                ->latest('created_at')
                ->take(5)
                ->get()
                ->map(fn (Enquiry $e) => [
                    'id' => $e->id,
                    'name' => $e->name,
                    'program' => $e->program,
                    'status' => $e->status,
                    'createdAt' => $e->created_at?->toIso8601String(),
                ])
                ->values()
                ->all();

            $months = $this->bucketMonths($start, $end);
            $enrollmentRows = Enrollment::query()
                ->whereBetween('created_at', [$months->first()['start'], $end])
                ->get(['created_at', 'status']);
            $certificateRows = Certificate::query()
                ->whereBetween('created_at', [$months->first()['start'], $end])
                ->get(['created_at', 'status']);
            $studentRows = User::query()
                ->where('role', 'student')
                ->whereBetween('created_at', [$months->first()['start'], $end])
                ->get(['created_at']);

            $enrollmentSeries = $this->monthlySeries($months, $enrollmentRows, 'created_at');
            $completionSeries = $this->monthlySeries($months, $enrollmentRows->where('status', 'completed'), 'created_at');
            $certificateSeries = $this->monthlySeries($months, $certificateRows, 'created_at');
            $studentSeries = $this->monthlySeries($months, $studentRows, 'created_at');

            $revenueByCourse = Course::query()
                ->select(['id', 'title', 'price'])
                ->withCount(['enrollments as enrollments_count' => fn ($q) => $q->whereBetween('created_at', [$start, $end])])
                ->orderByDesc('enrollments_count')
                ->take(6)
                ->get()
                ->map(fn (Course $c) => [
                    'label' => $c->title,
                    'value' => round($this->priceToNumber($c->price) * $c->enrollments_count, 2),
                ])
                ->values()
                ->all();

            $categorySplit = Course::query()
                ->select('category', DB::raw('count(*) as total'))
                ->whereNotNull('category')
                ->where('category', '!=', '')
                ->groupBy('category')
                ->orderByDesc('total')
                ->get()
                ->map(fn ($row) => ['label' => $row->category, 'value' => (int) $row->total])
                ->values()
                ->all();

            $enquiryStatus = collect(['new', 'contacted', 'enrolled', 'closed'])
                ->map(fn ($status) => [
                    'label' => ucfirst($status),
                    'value' => Enquiry::where('status', $status)->count(),
                    'color' => match ($status) {
                        'new' => '#38bdf8',
                        'contacted' => '#eec369',
                        'enrolled' => '#34d399',
                        'closed' => '#9a9890',
                        default => '#982cdc',
                    },
                ])
                ->values()
                ->all();

            $pendingActions = [
                [
                    'label' => 'New enquiries need reply',
                    'count' => $newEnquiries,
                    'href' => '/admin/enquiries?status=new',
                    'tone' => $newEnquiries > 0 ? 'amber' : 'muted',
                ],
                [
                    'label' => 'Enrollments completed (review certificates)',
                    'count' => Enrollment::where('status', 'completed')
                        ->whereNotExists(function ($q) {
                            $q->selectRaw('1')
                                ->from('certificates')
                                ->whereColumn('certificates.user_id', 'enrollments.user_id')
                                ->whereColumn('certificates.course_id', 'enrollments.course_id')
                                ->where('certificates.status', 'active');
                        })
                        ->count(),
                    'href' => '/admin/certificates',
                    'tone' => 'violet',
                ],
                [
                    'label' => 'Draft courses',
                    'count' => Course::where('status', 'draft')->count(),
                    'href' => '/admin/courses?status=draft',
                    'tone' => 'muted',
                ],
            ];

            return [
                'range' => $range,
                'rangeLabel' => $rangeLabel,
                'rangeFrom' => $start->toDateString(),
                'rangeTo' => $end->toDateString(),
                'ranges' => [
                    ['value' => 'today', 'label' => 'Today'],
                    ['value' => '7d', 'label' => '7 days'],
                    ['value' => '30d', 'label' => '30 days'],
                    ['value' => '90d', 'label' => '90 days'],
                    ['value' => '365d', 'label' => '12 months'],
                ],
                'stats' => [
                    $this->stat('students', 'Total Students', $totalStudents, 'users', 'violet', "{$activeStudents} active · {$inactiveStudents} inactive", $newStudentsInRange, $newStudentsPrev, 'new this period'),
                    $this->stat('enrollments', 'Enrollments', $totalEnrollments, 'layers', 'sky', "{$enrollmentsInRange} in selected period", $enrollmentsInRange, $enrollmentsPrev, 'vs previous period'),
                    $this->stat('revenue', 'Estimated Revenue', $revenueInRange, 'trending', 'emerald', 'Based on enrollments × course price', $revenueInRange, $revenuePrev, 'vs previous period', '₹'),
                    $this->stat('enquiries', 'New Enquiries', $newEnquiries, 'message', 'amber', "{$enquiriesInRange} received in period", $enquiriesInRange, $enquiriesPrev, 'vs previous period'),
                    $this->stat('certificates', 'Certificates Issued', $activeCertificates, 'award', 'gold', "{$totalCertificates} total · {$revokedCertificates} revoked", $certificatesInRange, $certificatesPrev, 'issued this period'),
                    $this->stat('completion', 'Completion Rate', $completionRate, 'target', 'lime', "{$completedEnrollments} completed overall", $completionRateInRange, $completionRatePrev, 'vs previous period', '%'),
                ],
                // Back-compat for existing UI
                'secondary' => [
                    ['label' => 'Active Students', 'value' => $activeStudents, 'icon' => 'activity', 'accent' => 'emerald'],
                    ['label' => 'Inactive Students', 'value' => $inactiveStudents, 'icon' => 'userX', 'accent' => 'rose'],
                    ['label' => 'Enrollments (period)', 'value' => $enrollmentsInRange, 'icon' => 'layers', 'accent' => 'violet', 'sub' => 'in selected range'],
                    ['label' => 'Completion Rate', 'value' => $completionRate, 'suffix' => '%', 'icon' => 'target', 'accent' => 'lime', 'sub' => "{$completedEnrollments} completed"],
                    ['label' => 'New Enquiries', 'value' => $newEnquiries, 'icon' => 'message', 'accent' => 'amber', 'sub' => 'awaiting response'],
                    ['label' => 'Published Courses', 'value' => $publishedCourses, 'icon' => 'book', 'accent' => 'sky', 'sub' => "{$totalCourses} total"],
                ],
                'charts' => [
                    'months' => $months->pluck('label')->all(),
                    'enrollments' => $enrollmentSeries,
                    'completions' => $completionSeries,
                    'certificates' => $certificateSeries,
                    'students' => $studentSeries,
                    'courseDistribution' => Course::query()
                        ->select(['id', 'title'])
                        ->withCount('enrollments')
                        ->has('enrollments')
                        ->orderByDesc('enrollments_count')
                        ->take(6)
                        ->get()
                        ->map(fn (Course $c) => ['label' => $c->title, 'value' => $c->enrollments_count])
                        ->values()
                        ->all(),
                    'certificateStatus' => [
                        ['label' => 'Active', 'value' => $activeCertificates, 'color' => '#34d399'],
                        ['label' => 'Revoked', 'value' => $revokedCertificates, 'color' => '#ff5a5a'],
                        ['label' => 'Expired', 'value' => Certificate::whereNotNull('expires_at')->whereDate('expires_at', '<', now())->count(), 'color' => '#eec369'],
                    ],
                    'tiers' => Course::query()
                        ->selectRaw('tier, count(*) as total')
                        ->groupBy('tier')
                        ->pluck('total', 'tier')
                        ->map(fn ($v, $k) => ['label' => ucfirst(str_replace('-', ' ', (string) $k)), 'value' => (int) $v])
                        ->values()
                        ->all(),
                    'revenueByCourse' => $revenueByCourse,
                    'categorySplit' => $categorySplit,
                    'enquiryStatus' => $enquiryStatus,
                ],
                'coursePerformance' => $coursePerformance,
                'latestEnrollments' => $latestEnrollments,
                'latestEnquiries' => $latestEnquiries,
                'pendingActions' => $pendingActions,
                'recentActivity' => $this->recentActivity(),
            ];
        });
    }

    /** @return array<string, mixed> */
    public function student(User $user): array
    {
        $enrollments = Enrollment::query()
            ->where('user_id', $user->id)
            ->select(['id', 'user_id', 'course_id', 'progress', 'hours_completed', 'status', 'enrolled_at', 'last_accessed_at', 'completed_at', 'created_at'])
            ->with(['course:id,title,slug,duration,hours,level,image,category,instructor_id', 'course.instructor:id,name,slug,avatar'])
            ->latest('enrolled_at')
            ->get();

        $courseIds = $enrollments->pluck('course_id');
        $certificates = Certificate::query()
            ->where('user_id', $user->id)
            ->select(['id', 'uuid', 'code', 'course_title', 'course_slug', 'issued_at', 'expires_at', 'grade', 'score', 'instructor_name', 'status'])
            ->latest('issued_at')
            ->get()
            ->map(fn (Certificate $c) => [
                'id' => $c->id,
                'uuid' => $c->uuid,
                'code' => $c->code,
                'courseName' => $c->course_title,
                'courseSlug' => $c->course_slug,
                'issuedAt' => $c->issued_at?->toDateString(),
                'expiresAt' => $c->expires_at?->toDateString(),
                'grade' => $c->grade,
                'score' => $c->score,
                'instructorName' => $c->instructor_name,
                'status' => $c->isRevoked() ? 'revoked' : ($c->isExpired() ? 'expired' : 'active'),
                'downloadUrl' => route('certificates.download', ['certificate' => $c->uuid], false),
                'verifyUrl' => route('certificate.verify', ['code' => $c->code], false),
            ]);

        $notifications = $user->notifications()
            ->select(['id', 'user_id', 'type', 'title', 'message', 'action_url', 'read_at', 'created_at'])
            ->latest('created_at')
            ->take(30)
            ->get()
            ->map(fn ($n) => [
                'id' => $n->id,
                'type' => $n->type,
                'title' => $n->title,
                'message' => $n->message,
                'actionUrl' => $n->action_url,
                'read' => $n->read_at !== null,
                'createdAt' => $n->created_at?->toIso8601String(),
            ]);

        $recommendations = Course::query()
            ->published()
            ->whereNotIn('id', $courseIds)
            ->select(['id', 'title', 'slug', 'tagline', 'price', 'duration', 'hours', 'level', 'category', 'rating', 'image', 'instructor_id'])
            ->with('instructor:id,name,slug,avatar')
            ->orderByDesc('rating')
            ->take(4)
            ->get()
            ->map(fn (Course $c) => $this->courseCard($c));

        $wishlist = $user->wishlist()
            ->select(['courses.id', 'courses.title', 'courses.slug', 'courses.tagline', 'courses.price', 'courses.duration', 'courses.hours', 'courses.level', 'courses.category', 'courses.rating', 'courses.image', 'courses.instructor_id'])
            ->with('instructor:id,name,slug,avatar')
            ->get()
            ->map(fn (Course $c) => $this->courseCard($c));

        $hoursLearned = (int) $enrollments->sum('hours_completed');
        $completed = $enrollments->where('status', 'completed')->count();
        $inProgress = $enrollments->where('status', 'active')->count();

        $continueLearning = $enrollments
            ->filter(fn (Enrollment $e) => $e->status === 'active' && $e->course)
            ->sortByDesc(fn (Enrollment $e) => $e->last_accessed_at?->timestamp ?? $e->enrolled_at?->timestamp ?? 0)
            ->first();

        $upcoming = $enrollments
            ->filter(fn (Enrollment $e) => $e->status === 'active' && $e->course)
            ->sortByDesc(fn (Enrollment $e) => $e->last_accessed_at?->timestamp ?? 0)
            ->take(4)
            ->map(fn (Enrollment $e) => [
                'id' => $e->id,
                'title' => $e->course?->title,
                'slug' => $e->course?->slug,
                'progress' => $e->progress,
                'lastAccessedAt' => $e->last_accessed_at?->toIso8601String(),
                'actionLabel' => $e->progress > 0 ? 'Resume learning' : 'Start course',
                'learnUrl' => $e->course ? route('learn.show', ['slug' => $e->course->slug], false) : null,
            ])
            ->values();

        return [
            'stats' => [
                ['id' => 'enrolled', 'label' => 'Enrolled Courses', 'value' => $enrollments->count(), 'icon' => 'book', 'accent' => 'violet', 'hint' => "{$inProgress} in progress"],
                ['id' => 'completed', 'label' => 'Completed', 'value' => $completed, 'icon' => 'check', 'accent' => 'emerald', 'hint' => $enrollments->count() ? round(($completed / $enrollments->count()) * 100).'% completion rate' : 'Start learning'],
                ['id' => 'hours', 'label' => 'Hours Learned', 'value' => $hoursLearned, 'icon' => 'clock', 'accent' => 'sky', 'hint' => 'tracked across courses'],
                ['id' => 'certificates', 'label' => 'Certificates', 'value' => $certificates->where('status', 'active')->count(), 'icon' => 'award', 'accent' => 'gold', 'hint' => $certificates->count().' total issued'],
            ],
            'continueLearning' => $continueLearning ? [
                'id' => $continueLearning->id,
                'progress' => $continueLearning->progress,
                'hoursCompleted' => $continueLearning->hours_completed,
                'status' => $continueLearning->status,
                'lastAccessedAt' => $continueLearning->last_accessed_at?->toIso8601String(),
                'course' => $continueLearning->course ? [
                    'id' => $continueLearning->course->id,
                    'title' => $continueLearning->course->title,
                    'slug' => $continueLearning->course->slug,
                    'duration' => $continueLearning->course->duration,
                    'hours' => $continueLearning->course->hours,
                    'level' => $continueLearning->course->level,
                    'image' => $continueLearning->course->image,
                    'category' => $continueLearning->course->category,
                    'instructor' => $continueLearning->course->instructor?->name,
                    'instructorAvatar' => $continueLearning->course->instructor?->avatar,
                    'learnUrl' => route('learn.show', ['slug' => $continueLearning->course->slug], false),
                    'courseUrl' => route('courses.show', ['slug' => $continueLearning->course->slug], false),
                ] : null,
            ] : null,
            'enrollments' => $enrollments->map(fn (Enrollment $e) => [
                'id' => $e->id,
                'progress' => $e->progress,
                'hoursCompleted' => $e->hours_completed,
                'status' => $e->status,
                'enrolledAt' => $e->enrolled_at?->toDateString(),
                'lastAccessedAt' => $e->last_accessed_at?->toIso8601String(),
                'completedAt' => $e->completed_at?->toDateString(),
                'course' => $e->course ? [
                    'id' => $e->course->id,
                    'title' => $e->course->title,
                    'slug' => $e->course->slug,
                    'duration' => $e->course->duration,
                    'hours' => $e->course->hours,
                    'level' => $e->course->level,
                    'image' => $e->course->image,
                    'category' => $e->course->category,
                    'instructor' => $e->course->instructor?->name,
                    'instructorAvatar' => $e->course->instructor?->avatar,
                    'learnUrl' => route('learn.show', ['slug' => $e->course->slug], false),
                    'courseUrl' => route('courses.show', ['slug' => $e->course->slug], false),
                ] : null,
            ]),
            'certificates' => $certificates,
            'notifications' => $notifications,
            'recommendations' => $recommendations,
            'wishlist' => $wishlist,
            'upcoming' => $upcoming,
            'recentActivity' => $this->studentActivity($enrollments, $certificates),
        ];
    }

    /** @return array<string, mixed> */
    public function instructor(Instructor $instructor): array
    {
        $courseIds = $instructor->courses()->pluck('id');
        $courses = $instructor->courses()
            ->select(['id', 'title', 'slug', 'category', 'status', 'level', 'rating', 'image', 'instructor_id'])
            ->withCount('enrollments')
            ->orderByDesc('enrollments_count')
            ->get();
        $enrollments = Enrollment::whereIn('course_id', $courseIds)->get(['id', 'user_id', 'course_id', 'progress', 'status', 'created_at', 'enrolled_at']);
        $certificates = Certificate::whereIn('course_id', $courseIds)->get(['id', 'status']);

        $months = $this->lastMonths(12);
        $rows = Enrollment::whereIn('course_id', $courseIds)
            ->where('created_at', '>=', $months->first()['start'])
            ->get(['created_at', 'status']);

        $totalStudents = $enrollments->pluck('user_id')->unique()->count();
        $completed = $enrollments->where('status', 'completed')->count();
        $avgProgress = $enrollments->count() ? round((float) $enrollments->avg('progress'), 1) : 0.0;

        return [
            'instructor' => [
                'id' => $instructor->id,
                'name' => $instructor->name,
                'slug' => $instructor->slug,
                'title' => $instructor->title,
                'specialization' => $instructor->specialization,
                'avatar' => $instructor->avatar,
                'rating' => (float) $instructor->rating,
            ],
            'stats' => [
                ['id' => 'students', 'label' => 'My Students', 'value' => $totalStudents, 'icon' => 'users', 'accent' => 'violet', 'hint' => 'unique learners'],
                ['id' => 'courses', 'label' => 'My Courses', 'value' => $courses->count(), 'icon' => 'book', 'accent' => 'lime', 'hint' => $courses->where('status', 'published')->count().' published'],
                ['id' => 'certificates', 'label' => 'Certificates', 'value' => $certificates->where('status', 'active')->count(), 'icon' => 'award', 'accent' => 'gold', 'hint' => 'issued to my students'],
                ['id' => 'completion', 'label' => 'Avg. Completion', 'value' => $avgProgress, 'suffix' => '%', 'icon' => 'target', 'accent' => 'emerald', 'hint' => "{$completed} completed enrollments"],
            ],
            'charts' => [
                'months' => $months->pluck('label')->all(),
                'enrollments' => $this->monthlySeries($months, $rows, 'created_at'),
                'completions' => $this->monthlySeries($months, $rows->where('status', 'completed'), 'created_at'),
                'courseDistribution' => $courses->map(fn (Course $c) => ['label' => $c->title, 'value' => $c->enrollments_count])->values()->all(),
            ],
            'courses' => $courses->map(fn (Course $c) => [
                'id' => $c->id,
                'title' => $c->title,
                'slug' => $c->slug,
                'category' => $c->category,
                'status' => $c->status,
                'level' => $c->level,
                'rating' => (float) $c->rating,
                'enrollments' => $c->enrollments_count,
                'image' => $c->image,
            ]),
            'recentEnrollments' => Enrollment::whereIn('course_id', $courseIds)
                ->select(['id', 'user_id', 'course_id', 'progress', 'status', 'created_at'])
                ->with(['user:id,name,email', 'course:id,title,slug'])
                ->latest('created_at')
                ->take(8)
                ->get()
                ->map(fn (Enrollment $e) => [
                    'id' => $e->id,
                    'student' => $e->user?->name ?? 'Deleted user',
                    'email' => $e->user?->email,
                    'course' => $e->course?->title,
                    'progress' => $e->progress,
                    'status' => $e->status,
                    'createdAt' => $e->created_at?->toIso8601String(),
                ]),
        ];
    }

    private function courseCard(Course $c): array
    {
        return [
            'id' => $c->id,
            'title' => $c->title,
            'slug' => $c->slug,
            'tagline' => $c->tagline,
            'price' => $c->price,
            'duration' => $c->duration,
            'hours' => $c->hours,
            'level' => $c->level,
            'category' => $c->category,
            'rating' => (float) $c->rating,
            'image' => $c->image,
            'instructor' => $c->instructor?->name,
            'instructorAvatar' => $c->instructor?->avatar,
        ];
    }

    /**
     * @return array{0: Carbon, 1: Carbon, 2: string, 3: string}
     */
    private function resolveRange(string $range, ?string $from, ?string $to): array
    {
        $now = now();
        $range = in_array($range, ['today', '7d', '30d', '90d', '365d', 'custom'], true) ? $range : '30d';

        if ($range === 'custom' && $from && $to) {
            try {
                $start = Carbon::parse($from)->startOfDay();
                $end = Carbon::parse($to)->endOfDay();
                if ($start->lte($end)) {
                    return [$start, $end, 'custom', $start->format('M j, Y').' - '.$end->format('M j, Y')];
                }
            } catch (\Throwable) {
                // fall through to default
            }
        }

        return match ($range) {
            'today' => [$now->copy()->startOfDay(), $now->copy()->endOfDay(), 'today', 'Today'],
            '7d' => [$now->copy()->subDays(6)->startOfDay(), $now->copy()->endOfDay(), '7d', 'Last 7 days'],
            '90d' => [$now->copy()->subDays(89)->startOfDay(), $now->copy()->endOfDay(), '90d', 'Last 90 days'],
            '365d' => [$now->copy()->subDays(364)->startOfDay(), $now->copy()->endOfDay(), '365d', 'Last 12 months'],
            default => [$now->copy()->subDays(29)->startOfDay(), $now->copy()->endOfDay(), '30d', 'Last 30 days'],
        };
    }

    /** @return array<string, mixed> */
    private function stat(string $id, string $label, int|float $value, string $icon, string $accent, string $hint, int|float $current, int|float $previous, string $trendLabel, string $prefix = '', string $suffix = ''): array
    {
        $delta = $this->percentDelta($current, $previous);

        return [
            'id' => $id,
            'label' => $label,
            'value' => $value,
            'icon' => $icon,
            'accent' => $accent,
            'hint' => $hint,
            'trend' => $delta['percent'],
            'trendDirection' => $delta['direction'],
            'trendLabel' => $trendLabel,
            'prefix' => $prefix,
            'suffix' => $suffix,
        ];
    }

    /** @return array{percent: float, direction: 'up'|'down'|'flat'} */
    private function percentDelta(int|float $current, int|float $previous): array
    {
        if ((float) $previous === 0.0) {
            $percent = (float) $current > 0 ? 100.0 : 0.0;
        } else {
            $percent = round(((((float) $current - (float) $previous) / abs((float) $previous)) * 100), 1);
        }

        return [
            'percent' => abs($percent),
            'direction' => $percent > 0 ? 'up' : ($percent < 0 ? 'down' : 'flat'),
        ];
    }

    private function priceToNumber(?string $price): float
    {
        if (! $price) {
            return 0.0;
        }
        $clean = preg_replace('/[^\d.]/', '', str_replace(',', '', $price));
        return is_numeric($clean) ? (float) $clean : 0.0;
    }

    private function sumRevenueForEnrollments(Carbon $start, Carbon $end): float
    {
        $rows = Enrollment::query()
            ->join('courses', 'courses.id', '=', 'enrollments.course_id')
            ->whereBetween('enrollments.created_at', [$start, $end])
            ->get(['courses.price']);

        return round((float) $rows->sum(fn ($row) => $this->priceToNumber($row->price)), 2);
    }

    /** @return Collection<int, array{start: Carbon, label: string, key: string}> */
    private function bucketMonths(Carbon $start, Carbon $end): Collection
    {
        $months = collect();
        $cursor = $start->copy()->startOfMonth();
        $last = $end->copy()->startOfMonth();

        while ($cursor->lte($last)) {
            $months->push([
                'start' => $cursor->copy(),
                'label' => $cursor->format('M'),
                'key' => $cursor->format('Y-m'),
            ]);
            $cursor->addMonth();
        }

        if ($months->isEmpty()) {
            $months->push([
                'start' => $start->copy()->startOfMonth(),
                'label' => $start->format('M'),
                'key' => $start->format('Y-m'),
            ]);
        }

        return $months->take(12)->values();
    }

    /** @return Collection<int, array{start: Carbon, label: string, key: string}> */
    private function lastMonths(int $count): Collection
    {
        return collect(range($count - 1, 0))->map(function (int $back) {
            $date = now()->startOfMonth()->subMonths($back);

            return [
                'start' => $date->copy(),
                'label' => $date->format('M'),
                'key' => $date->format('Y-m'),
            ];
        })->values();
    }

    /** @return list<int> */
    private function monthlySeries(Collection $months, Collection $rows, string $column): array
    {
        $counts = $rows->groupBy(function ($row) use ($column) {
            $value = $row->{$column};

            return $value instanceof \DateTimeInterface
                ? $value->format('Y-m')
                : Carbon::parse($value)->format('Y-m');
        })->map->count();

        return $months->map(fn (array $m) => (int) ($counts[$m['key']] ?? 0))->all();
    }

    /** @return list<array<string, mixed>> */
    private function recentActivity(): array
    {
        $entries = collect();

        Activity::query()->select(['id', 'user_id', 'type', 'description', 'created_at'])
            ->with('user:id,name')
            ->latest('created_at')
            ->take(8)
            ->get()
            ->each(function (Activity $a) use (&$entries) {
                $entries->push([
                    'id' => 'activity-'.$a->id,
                    'type' => $a->type,
                    'description' => $a->description,
                    'actor' => $a->user?->name,
                    'createdAt' => $a->created_at?->toIso8601String(),
                ]);
            });

        Enrollment::query()->select(['id', 'user_id', 'course_id', 'created_at'])
            ->with(['user:id,name', 'course:id,title'])
            ->latest('created_at')
            ->take(6)
            ->get()
            ->each(function (Enrollment $e) use (&$entries) {
                $entries->push([
                    'id' => 'enrollment-'.$e->id,
                    'type' => 'enrollment',
                    'description' => ($e->user?->name ?? 'A student').' enrolled in '.($e->course?->title ?? 'a course'),
                    'actor' => $e->user?->name,
                    'createdAt' => $e->created_at?->toIso8601String(),
                ]);
            });

        Certificate::query()->select(['id', 'user_id', 'code', 'student_name', 'created_at'])
            ->with('user:id,name')
            ->latest('created_at')
            ->take(5)
            ->get()
            ->each(function (Certificate $c) use (&$entries) {
                $entries->push([
                    'id' => 'certificate-'.$c->id,
                    'type' => 'certificate',
                    'description' => "Certificate {$c->code} issued to {$c->student_name}",
                    'actor' => $c->user?->name,
                    'createdAt' => $c->created_at?->toIso8601String(),
                ]);
            });

        Enquiry::query()->select(['id', 'name', 'program', 'created_at'])
            ->latest('created_at')
            ->take(4)
            ->get()
            ->each(function (Enquiry $e) use (&$entries) {
                $entries->push([
                    'id' => 'enquiry-'.$e->id,
                    'type' => 'enquiry',
                    'description' => "New enquiry from {$e->name} about {$e->program}",
                    'actor' => $e->name,
                    'createdAt' => $e->created_at?->toIso8601String(),
                ]);
            });

        return $entries
            ->filter(fn ($e) => ! empty($e['createdAt']))
            ->sortByDesc('createdAt')
            ->take(12)
            ->values()
            ->all();
    }

    /** @return list<array<string, mixed>> */
    private function studentActivity(Collection $enrollments, Collection $certificates): array
    {
        $entries = collect();

        $enrollments->each(function (Enrollment $e) use (&$entries) {
            $entries->push([
                'id' => 'enrollment-'.$e->id,
                'type' => 'enrollment',
                'description' => 'Enrolled in '.($e->course?->title ?? 'a course'),
                'createdAt' => $e->created_at?->toIso8601String(),
            ]);
            if ($e->completed_at) {
                $entries->push([
                    'id' => 'completion-'.$e->id,
                    'type' => 'completion',
                    'description' => 'Completed '.($e->course?->title ?? 'a course'),
                    'createdAt' => $e->completed_at->toIso8601String(),
                ]);
            }
        });

        $certificates->each(function (array $c) use (&$entries) {
            $entries->push([
                'id' => 'certificate-'.$c['id'],
                'type' => 'certificate',
                'description' => "Earned a certificate for {$c['courseName']}",
                'createdAt' => $c['issuedAt'] ? Carbon::parse($c['issuedAt'])->toIso8601String() : null,
            ]);
        });

        return $entries
            ->filter(fn ($e) => ! empty($e['createdAt']))
            ->sortByDesc('createdAt')
            ->take(10)
            ->values()
            ->all();
    }
}
