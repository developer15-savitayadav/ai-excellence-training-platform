import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Head, Link, router, usePage } from '@inertiajs/react';
import {
    ArrowLeft,
    Award,
    BookOpen,
    Check,
    CheckCircle2,
    ChevronDown,
    ChevronLeft,
    ChevronRight,
    Circle,
    ClipboardList,
    Clock3,
    FileText,
    GraduationCap,
    HelpCircle,
    Layers3,
    Menu,
    Moon,
    NotebookPen,
    PanelLeftClose,
    PanelLeftOpen,
    Play,
    Sparkles,
    Star,
    Sun,
    Video,
    X,
} from 'lucide-react';
import Avatar from '../../Components/ui/Avatar';

const LESSON_ICONS = {
    video: Video,
    article: FileText,
    quiz: HelpCircle,
    assignment: ClipboardList,
};

const LESSON_LABELS = {
    video: 'Video',
    article: 'Article',
    quiz: 'Quiz',
    assignment: 'Assignment',
};

const DEFAULT_TABS = ['Overview', 'Notes', 'Resources', 'Instructor'];

function cn(...classes) {
    return classes.filter(Boolean).join(' ');
}

function formatDuration(value) {
    if (typeof value === 'number') return `${value} min`;
    if (typeof value === 'string' && value.trim()) return value;
    return '—';
}

function formatTimer(seconds) {
    const safe = Math.max(0, Number(seconds) || 0);
    const minutes = Math.floor(safe / 60);
    return `${minutes}:${String(safe % 60).padStart(2, '0')}`;
}

function assetUrl(path) {
    if (!path) return null;
    if (/^(https?:\/\/|\/)/i.test(path)) return path;
    return `/${path}`;
}

function compactNumber(value) {
    const number = Number(value) || 0;
    if (number >= 1000) return `${(number / 1000).toFixed(number >= 10000 ? 0 : 1)}k`;
    return String(number);
}

function themeVariables(isDark) {
    return isDark
        ? {
              '--learn-bg': '#171714',
              '--learn-surface': '#1f1f1b',
              '--learn-surface-2': '#252521',
              '--learn-border': 'rgba(255,255,255,0.08)',
              '--learn-text': '#f5f4ef',
              '--learn-muted': '#a8a7a1',
              '--learn-hover': 'rgba(255,255,255,0.05)',
              '--learn-accent': '#eec369',
              '--learn-accent-strong': '#eec369',
              '--learn-accent-ink': '#23231e',
              '--learn-shadow': '0 24px 60px -30px rgba(0,0,0,0.85)',
          }
        : {
              '--learn-bg': '#f4f4f0',
              '--learn-surface': '#ffffff',
              '--learn-surface-2': '#fbfbf8',
              '--learn-border': 'rgba(0,0,0,0.07)',
              '--learn-text': '#23231e',
              '--learn-muted': '#6f6e69',
              '--learn-hover': 'rgba(0,0,0,0.035)',
              '--learn-accent': '#eec369',
              '--learn-accent-strong': '#936414',
              '--learn-accent-ink': '#23231e',
              '--learn-shadow': '0 18px 50px -30px rgba(35,35,30,0.35)',
          };
}

function useLearnTheme() {
    const [theme, setTheme] = useState(() => {
        try {
            return localStorage.getItem('dashboard-theme') === 'dark' ? 'dark' : 'light';
        } catch {
            return 'light';
        }
    });

    useEffect(() => {
        try {
            localStorage.setItem('dashboard-theme', theme);
        } catch {
            // Ignore storage restrictions.
        }
    }, [theme]);

    return [theme, () => setTheme((current) => (current === 'dark' ? 'light' : 'dark'))];
}

function IconButton({ label, onClick, children, className = '' }) {
    return (
        <button
            type="button"
            onClick={onClick}
            aria-label={label}
            title={label}
            className={cn(
                'inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[var(--learn-border)] bg-[var(--learn-surface)] text-[var(--learn-muted)] transition-colors hover:bg-[var(--learn-hover)] hover:text-[var(--learn-text)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#eec369]/50',
                className,
            )}
        >
            {children}
        </button>
    );
}

function Pill({ children, tone = 'neutral', className = '' }) {
    const tones = {
        neutral: 'border-[var(--learn-border)] bg-[var(--learn-hover)] text-[var(--learn-muted)]',
        accent: 'border-[#eec369]/35 bg-[#eec369]/15 text-[var(--learn-accent-strong)]',
        success: 'border-emerald-500/25 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
    };

    return (
        <span
            className={cn(
                'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold',
                tones[tone] || tones.neutral,
                className,
            )}
        >
            {children}
        </span>
    );
}

function EmptyState({ icon: Icon, title, description, className = '' }) {
    return (
        <div
            className={cn(
                'flex flex-col items-center justify-center rounded-2xl border border-dashed border-[var(--learn-border)] bg-[var(--learn-surface-2)] px-6 py-10 text-center',
                className,
            )}
        >
            {Icon && (
                <span className="mb-3 flex h-11 w-11 items-center justify-center rounded-2xl bg-[#eec369]/15 text-[var(--learn-accent-strong)]">
                    <Icon className="h-5 w-5" strokeWidth={1.8} />
                </span>
            )}
            <p className="text-sm font-semibold text-[var(--learn-text)]">{title}</p>
            {description && (
                <p className="mt-1.5 max-w-sm text-xs leading-relaxed text-[var(--learn-muted)]">{description}</p>
            )}
        </div>
    );
}

function ProgressRing({ value, size = 92, stroke = 7 }) {
    const percentage = Math.max(0, Math.min(100, Math.round(Number(value) || 0)));
    const radius = (size - stroke) / 2;
    const circumference = 2 * Math.PI * radius;

    return (
        <div className="relative inline-flex shrink-0 items-center justify-center" style={{ width: size, height: size }}>
            <svg width={size} height={size} className="-rotate-90" aria-hidden="true">
                <circle
                    cx={size / 2}
                    cy={size / 2}
                    r={radius}
                    fill="none"
                    stroke="var(--learn-border)"
                    strokeWidth={stroke}
                />
                <circle
                    cx={size / 2}
                    cy={size / 2}
                    r={radius}
                    fill="none"
                    stroke="var(--learn-accent)"
                    strokeWidth={stroke}
                    strokeLinecap="round"
                    strokeDasharray={circumference}
                    strokeDashoffset={circumference - (percentage / 100) * circumference}
                    className="transition-all duration-500"
                />
            </svg>
            <span className="absolute text-sm font-bold text-[var(--learn-text)]">{percentage}%</span>
        </div>
    );
}

function TopBar({ course, progressPct, isDark, onToggleTheme, onOpenSidebar, collapsed, onToggleCollapse }) {
    return (
        <header className="z-30 flex h-16 shrink-0 items-center gap-3 border-b border-[var(--learn-border)] bg-[var(--learn-bg)] px-3 sm:px-4">
            <IconButton label="Open course outline" onClick={onOpenSidebar} className="lg:hidden">
                <Menu className="h-4.5 w-4.5" strokeWidth={1.8} />
            </IconButton>

            <Link
                href="/dashboard"
                className="inline-flex h-9 items-center gap-2 rounded-xl px-2 text-sm font-medium text-[var(--learn-muted)] transition-colors hover:bg-[var(--learn-hover)] hover:text-[var(--learn-text)]"
            >
                <ArrowLeft className="h-4 w-4" strokeWidth={1.8} />
                <span className="hidden sm:inline">Dashboard</span>
            </Link>

            <span className="hidden h-6 w-px bg-[var(--learn-border)] sm:block" />

            <div className="flex min-w-0 flex-1 items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-[#23231e] text-[10px] font-bold tracking-tight text-[#eec369]">
                    {course.image ? (
                        <img src={assetUrl(course.image)} alt="" className="h-full w-full object-cover" />
                    ) : (
                        'AI'
                    )}
                </span>
                <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-[var(--learn-text)]">{course.title || 'Course'}</p>
                    <p className="hidden truncate text-[11px] text-[var(--learn-muted)] sm:block">
                        {[course.category, course.level].filter(Boolean).join(' · ') || 'Course player'}
                    </p>
                </div>
            </div>

            <div className="hidden items-center gap-3 rounded-2xl border border-[var(--learn-border)] bg-[var(--learn-surface)] px-3 py-2 md:flex">
                <div className="h-1.5 w-32 overflow-hidden rounded-full bg-[var(--learn-hover)] lg:w-44">
                    <div
                        className="h-full rounded-full bg-[var(--learn-accent)] transition-all duration-500"
                        style={{ width: `${Math.round(progressPct)}%` }}
                    />
                </div>
                <span className="whitespace-nowrap text-[11px] font-semibold text-[var(--learn-muted)]">
                    {Math.round(progressPct)}% complete
                </span>
            </div>

            <IconButton label={isDark ? 'Switch to light mode' : 'Switch to dark mode'} onClick={onToggleTheme}>
                {isDark ? <Sun className="h-4 w-4" strokeWidth={1.8} /> : <Moon className="h-4 w-4" strokeWidth={1.8} />}
            </IconButton>

            <IconButton
                label={collapsed ? 'Expand course outline' : 'Collapse course outline'}
                onClick={onToggleCollapse}
                className="hidden lg:inline-flex"
            >
                {collapsed ? (
                    <PanelLeftOpen className="h-4 w-4" strokeWidth={1.8} />
                ) : (
                    <PanelLeftClose className="h-4 w-4" strokeWidth={1.8} />
                )}
            </IconButton>

            <IconButton label="Close player" onClick={() => router.visit('/dashboard')}>
                <X className="h-4 w-4" strokeWidth={1.8} />
            </IconButton>
        </header>
    );
}

function CurriculumSidebar({
    course,
    sections,
    currentLessonId,
    completedLessons,
    completedCount,
    totalLessons,
    progressPct,
    onSelectLesson,
    collapsed,
    onToggleCollapse,
    mobileOpen,
    onCloseMobile,
}) {
    const [expandedSections, setExpandedSections] = useState(() => new Set(sections.map((section) => section.id)));

    useEffect(() => {
        setExpandedSections(new Set(sections.map((section) => section.id)));
    }, [sections]);

    function toggleSection(id) {
        setExpandedSections((previous) => {
            const next = new Set(previous);
            if (next.has(id)) next.delete(id);
            else next.add(id);
            return next;
        });
    }

    const sidebarContent = (
        <div className="flex h-full flex-col bg-[var(--learn-surface)]">
            <div className={cn('border-b border-[var(--learn-border)]', collapsed ? 'px-2 py-3' : 'p-4')}>
                {collapsed ? (
                    <div className="flex flex-col items-center gap-2">
                        <button
                            type="button"
                            onClick={onToggleCollapse}
                            aria-label="Expand course outline"
                            className="flex h-9 w-9 items-center justify-center rounded-xl text-[var(--learn-muted)] hover:bg-[var(--learn-hover)] hover:text-[var(--learn-text)]"
                        >
                            <PanelLeftOpen className="h-4 w-4" strokeWidth={1.8} />
                        </button>
                        <span className="text-[10px] font-bold text-[var(--learn-accent-strong)]">
                            {Math.round(progressPct)}%
                        </span>
                    </div>
                ) : (
                    <>
                        <div className="flex items-start gap-3">
                            <span className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-[#eec369]/15 text-[var(--learn-accent-strong)]">
                                {course.image ? (
                                    <img src={assetUrl(course.image)} alt="" className="h-full w-full object-cover" />
                                ) : (
                                    <BookOpen className="h-5 w-5" strokeWidth={1.8} />
                                )}
                            </span>
                            <div className="min-w-0 flex-1">
                                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--learn-muted)]">
                                    Course outline
                                </p>
                                <p className="mt-0.5 truncate text-sm font-semibold text-[var(--learn-text)]">
                                    {course.title || 'Course'}
                                </p>
                            </div>
                        </div>
                        <div className="mt-4 flex items-center gap-3 rounded-2xl border border-[var(--learn-border)] bg-[var(--learn-surface-2)] p-3">
                            <ProgressRing value={progressPct} size={58} stroke={5} />
                            <div className="min-w-0">
                                <p className="text-xs font-semibold text-[var(--learn-text)]">
                                    {completedCount} of {totalLessons} lessons
                                </p>
                                <p className="mt-0.5 text-[11px] text-[var(--learn-muted)]">Keep your momentum going</p>
                            </div>
                        </div>
                    </>
                )}
            </div>

            <nav className="min-h-0 flex-1 overflow-y-auto px-2 py-3" aria-label="Course curriculum">
                {sections.length === 0 && (
                    <p className="px-2 py-6 text-center text-xs text-[var(--learn-muted)]">No lessons have been added yet.</p>
                )}

                {sections.map((section, sectionIndex) => {
                    const expanded = expandedSections.has(section.id);
                    return (
                        <div key={section.id} className="mb-1">
                            <button
                                type="button"
                                onClick={() => toggleSection(section.id)}
                                aria-expanded={expanded}
                                title={collapsed ? section.title : undefined}
                                className={cn(
                                    'flex w-full items-center gap-2 rounded-xl px-2.5 py-2 text-left transition-colors hover:bg-[var(--learn-hover)]',
                                    collapsed && 'justify-center px-0',
                                )}
                            >
                                {!collapsed && (
                                    <ChevronDown
                                        className={cn(
                                            'h-3.5 w-3.5 shrink-0 text-[var(--learn-muted)] transition-transform',
                                            !expanded && '-rotate-90',
                                        )}
                                        strokeWidth={2}
                                    />
                                )}
                                {!collapsed && (
                                    <span className="min-w-0 flex-1 truncate text-xs font-semibold text-[var(--learn-text)]">
                                        {section.title || `Module ${sectionIndex + 1}`}
                                    </span>
                                )}
                                {!collapsed && (
                                    <span className="text-[10px] font-medium text-[var(--learn-muted)]">
                                        {section.lessons?.length || 0}
                                    </span>
                                )}
                                {collapsed && <Layers3 className="h-4 w-4 text-[var(--learn-muted)]" strokeWidth={1.8} />}
                            </button>

                            {expanded &&
                                (section.lessons || []).map((lesson) => {
                                    const Icon = LESSON_ICONS[lesson.type] || FileText;
                                    const active = lesson.id === currentLessonId;
                                    const done = completedLessons.has(lesson.id);

                                    return (
                                        <button
                                            key={lesson.id}
                                            type="button"
                                            onClick={() => {
                                                onSelectLesson(lesson.id);
                                                if (mobileOpen) onCloseMobile();
                                            }}
                                            title={lesson.title}
                                            aria-current={active ? 'true' : undefined}
                                            className={cn(
                                                'group relative flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2 text-left transition-colors',
                                                collapsed ? 'justify-center px-0' : 'pl-6',
                                                active
                                                    ? 'bg-[#eec369]/10 text-[var(--learn-text)]'
                                                    : 'text-[var(--learn-muted)] hover:bg-[var(--learn-hover)] hover:text-[var(--learn-text)]',
                                            )}
                                        >
                                            {active && !collapsed && (
                                                <span className="absolute bottom-1.5 left-1 top-1.5 w-0.5 rounded-full bg-[var(--learn-accent)]" />
                                            )}
                                            <span
                                                className={cn(
                                                    'flex h-7 w-7 shrink-0 items-center justify-center rounded-lg',
                                                    done
                                                        ? 'bg-emerald-500/15 text-emerald-500'
                                                        : active
                                                          ? 'bg-[#eec369]/20 text-[var(--learn-accent-strong)]'
                                                          : 'bg-[var(--learn-hover)] text-[var(--learn-muted)]',
                                                )}
                                            >
                                                {done ? <Check className="h-3.5 w-3.5" strokeWidth={2.4} /> : <Icon className="h-3.5 w-3.5" strokeWidth={1.8} />}
                                            </span>
                                            {!collapsed && (
                                                <>
                                                    <span className="min-w-0 flex-1 truncate text-xs font-medium">{lesson.title}</span>
                                                    <span className="shrink-0 text-[10px] font-medium text-[var(--learn-muted)]">
                                                        {formatDuration(lesson.duration)}
                                                    </span>
                                                </>
                                            )}
                                        </button>
                                    );
                                })}
                        </div>
                    );
                })}
            </nav>

            {!collapsed && (
                <div className="border-t border-[var(--learn-border)] p-3">
                    <div className="flex items-center gap-3 rounded-2xl bg-[var(--learn-hover)] px-3 py-2.5">
                        <GraduationCap className="h-4 w-4 shrink-0 text-[var(--learn-accent-strong)]" strokeWidth={1.8} />
                        <p className="text-[11px] leading-relaxed text-[var(--learn-muted)]">
                            Complete each lesson to track your progress automatically.
                        </p>
                    </div>
                </div>
            )}
        </div>
    );

    return (
        <>
            <aside
                className={cn(
                    'hidden shrink-0 border-r border-[var(--learn-border)] transition-[width] duration-200 lg:block',
                    collapsed ? 'lg:w-[84px]' : 'lg:w-[300px]',
                )}
            >
                {sidebarContent}
            </aside>

            {mobileOpen && (
                <div className="fixed inset-0 z-50 lg:hidden">
                    <button
                        type="button"
                        aria-label="Close course outline"
                        onClick={onCloseMobile}
                        className="absolute inset-0 bg-black/50 backdrop-blur-[2px]"
                    />
                    <div className="absolute inset-y-0 left-0 w-[320px] max-w-[86vw] shadow-2xl">
                        <div className="absolute right-3 top-3 z-10">
                            <IconButton label="Close course outline" onClick={onCloseMobile}>
                                <X className="h-4 w-4" strokeWidth={1.8} />
                            </IconButton>
                        </div>
                        {sidebarContent}
                    </div>
                </div>
            )}
        </>
    );
}

function LessonHeader({ lesson, index, total, isComplete, onToggleComplete, onPrev, onNext, hasPrev, hasNext }) {
    const Icon = LESSON_ICONS[lesson.type] || FileText;

    return (
        <section className="rounded-3xl border border-[var(--learn-border)] bg-[var(--learn-surface)] p-5 shadow-[var(--learn-shadow)] sm:p-7">
            <div className="flex flex-wrap items-center gap-2">
                <Pill tone="accent">
                    <Icon className="h-3.5 w-3.5" strokeWidth={1.8} />
                    {LESSON_LABELS[lesson.type] || 'Lesson'}
                </Pill>
                <Pill>
                    Lesson {index + 1} of {total}
                </Pill>
                <Pill>
                    <Clock3 className="h-3.5 w-3.5" strokeWidth={1.8} />
                    {formatDuration(lesson.duration)}
                </Pill>
                {lesson.isPreview && <Pill tone="success">Preview</Pill>}
            </div>

            <div className="mt-4 flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
                <div className="min-w-0">
                    <h1 className="font-display text-2xl font-bold leading-tight tracking-tight text-[var(--learn-text)] sm:text-3xl">
                        {lesson.title}
                    </h1>
                    {lesson.description && (
                        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--learn-muted)]">{lesson.description}</p>
                    )}
                </div>

                <button
                    type="button"
                    onClick={onToggleComplete}
                    className={cn(
                        'inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-full px-5 text-sm font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#eec369]/50',
                        isComplete
                            ? 'border border-emerald-500/30 bg-emerald-500/10 text-emerald-600 hover:bg-emerald-500/15 dark:text-emerald-400'
                            : 'bg-[var(--learn-accent)] text-[var(--learn-accent-ink)] shadow-[0_10px_24px_-12px_rgba(238,195,105,0.9)] hover:-translate-y-0.5',
                    )}
                >
                    {isComplete ? <CheckCircle2 className="h-4 w-4" strokeWidth={2} /> : <Circle className="h-4 w-4" strokeWidth={2} />}
                    {isComplete ? 'Completed' : 'Mark as complete'}
                </button>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--learn-border)] pt-4">
                <button
                    type="button"
                    onClick={onPrev}
                    disabled={!hasPrev}
                    className="inline-flex h-9 items-center gap-2 rounded-xl border border-[var(--learn-border)] px-3.5 text-xs font-semibold text-[var(--learn-muted)] transition-colors hover:bg-[var(--learn-hover)] hover:text-[var(--learn-text)] disabled:cursor-not-allowed disabled:opacity-40"
                >
                    <ChevronLeft className="h-4 w-4" strokeWidth={1.8} />
                    Previous
                </button>

                <p className="hidden text-[11px] font-medium text-[var(--learn-muted)] sm:block">
                    Use ← / → keys to move between lessons
                </p>

                <button
                    type="button"
                    onClick={onNext}
                    disabled={!hasNext}
                    className="inline-flex h-9 items-center gap-2 rounded-xl bg-[var(--learn-text)] px-4 text-xs font-semibold text-[var(--learn-bg)] transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-35"
                >
                    Next lesson
                    <ChevronRight className="h-4 w-4" strokeWidth={1.8} />
                </button>
            </div>
        </section>
    );
}

function ArticleContent({ lesson }) {
    if (!lesson.content) {
        return (
            <EmptyState
                icon={FileText}
                title="Lesson content is not available yet"
                description="Your instructor has not added written material for this lesson. Check back soon."
            />
        );
    }

    return (
        <article
            className={cn(
                'text-[15px] leading-7 text-[var(--learn-text)]',
                '[&_h2]:mb-4 [&_h2]:mt-8 [&_h2]:font-display [&_h2]:text-xl [&_h2]:font-bold [&_h2]:tracking-tight [&_h2]:first:mt-0',
                '[&_h3]:mb-3 [&_h3]:mt-7 [&_h3]:font-display [&_h3]:text-base [&_h3]:font-semibold',
                '[&_p]:mb-4 [&_p]:leading-7 [&_p]:text-[var(--learn-muted)] [&_p:last-child]:mb-0',
                '[&_strong]:font-semibold [&_strong]:text-[var(--learn-text)]',
                '[&_ul]:mb-5 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5 [&_ul]:text-[var(--learn-muted)]',
                '[&_ol]:mb-5 [&_ol]:list-decimal [&_ol]:space-y-2 [&_ol]:pl-5 [&_ol]:text-[var(--learn-muted)]',
                '[&_a]:font-semibold [&_a]:text-[var(--learn-accent-strong)] [&_a]:underline [&_a]:underline-offset-4',
            )}
            dangerouslySetInnerHTML={{ __html: lesson.content }}
        />
    );
}

function VideoContent({ lesson }) {
    const source = lesson.videoUrl || lesson.video_url;

    if (!source) {
        return (
            <EmptyState
                icon={Video}
                title="No video has been added to this lesson"
                description="Once a video source is available, it will play here. You can still review the lesson details below."
            />
        );
    }

    return (
        <div className="overflow-hidden rounded-2xl border border-[var(--learn-border)] bg-black">
            <video key={lesson.id} src={source} controls playsInline className="aspect-video w-full bg-black" />
        </div>
    );
}

function QuizContent({ lesson, onComplete }) {
    const questions = Array.isArray(lesson.questions) ? lesson.questions : [];
    const [current, setCurrent] = useState(0);
    const [answers, setAnswers] = useState({});
    const [submitted, setSubmitted] = useState(false);
    const [timeLeft, setTimeLeft] = useState(() => Number(lesson.timeLimit) || 0);

    useEffect(() => {
        setCurrent(0);
        setAnswers({});
        setSubmitted(false);
        setTimeLeft(Number(lesson.timeLimit) || 0);
    }, [lesson.id, lesson.timeLimit]);

    useEffect(() => {
        if (submitted || !lesson.timeLimit) return undefined;
        if (timeLeft <= 0) {
            setSubmitted(true);
            return undefined;
        }
        const timer = setInterval(() => setTimeLeft((value) => value - 1), 1000);
        return () => clearInterval(timer);
    }, [submitted, lesson.timeLimit, timeLeft]);

    if (questions.length === 0) {
        return (
            <EmptyState
                icon={HelpCircle}
                title="Quiz questions are not available yet"
                description="There are no questions attached to this lesson at the moment."
            />
        );
    }

    const question = questions[current];
    const answeredCount = Object.keys(answers).length;
    const options = Array.isArray(question.options) ? question.options : [];

    function submitQuiz() {
        if (submitted) return;
        const correct = questions.filter((item, index) => answers[index] === item.correctIndex).length;
        setSubmitted(true);
        if (correct / questions.length >= 0.6) onComplete?.();
    }

    if (submitted) {
        const correct = questions.filter((item, index) => answers[index] === item.correctIndex).length;
        const percentage = Math.round((correct / questions.length) * 100);
        return (
            <div className="space-y-5">
                <div className="flex items-center gap-4 rounded-2xl border border-[var(--learn-border)] bg-[var(--learn-surface-2)] p-5">
                    <ProgressRing value={percentage} size={72} stroke={6} />
                    <div>
                        <p className="text-sm font-semibold text-[var(--learn-text)]">
                            {percentage >= 60 ? 'Well done — you passed!' : 'Keep practicing'}
                        </p>
                        <p className="mt-1 text-xs text-[var(--learn-muted)]">
                            {correct} of {questions.length} questions answered correctly.
                        </p>
                    </div>
                </div>

                <div className="space-y-3">
                    {questions.map((item, index) => {
                        const isCorrect = answers[index] === item.correctIndex;
                        return (
                            <div
                                key={item.id || index}
                                className="rounded-2xl border border-[var(--learn-border)] p-4"
                            >
                                <div className="flex items-start gap-3">
                                    <span
                                        className={cn(
                                            'flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-bold',
                                            isCorrect
                                                ? 'bg-emerald-500/15 text-emerald-500'
                                                : 'bg-rose-500/15 text-rose-500',
                                        )}
                                    >
                                        {isCorrect ? <Check className="h-3.5 w-3.5" /> : <X className="h-3.5 w-3.5" />}
                                    </span>
                                    <div className="min-w-0">
                                        <p className="text-sm font-medium text-[var(--learn-text)]">{item.text}</p>
                                        {item.explanation && (
                                            <p className="mt-1.5 text-xs leading-relaxed text-[var(--learn-muted)]">
                                                {item.explanation}
                                            </p>
                                        )}
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        );
    }

    return (
        <div className="space-y-5">
            <div className="flex items-center justify-between gap-3">
                <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--learn-accent-strong)]">
                        Question {current + 1} of {questions.length}
                    </p>
                    <p className="mt-1 text-sm font-semibold text-[var(--learn-text)]">{question.text}</p>
                </div>
                {lesson.timeLimit && (
                    <Pill>
                        <Clock3 className="h-3.5 w-3.5" strokeWidth={1.8} />
                        {formatTimer(timeLeft)}
                    </Pill>
                )}
            </div>

            <div className="flex flex-wrap gap-2">
                {questions.map((item, index) => (
                    <button
                        key={item.id || index}
                        type="button"
                        onClick={() => setCurrent(index)}
                        aria-current={index === current ? 'true' : undefined}
                        className={cn(
                            'flex h-8 w-8 items-center justify-center rounded-lg text-xs font-semibold transition-colors',
                            index === current
                                ? 'bg-[var(--learn-accent)] text-[var(--learn-accent-ink)]'
                                : answers[index] !== undefined
                                  ? 'bg-emerald-500/15 text-emerald-500'
                                  : 'bg-[var(--learn-hover)] text-[var(--learn-muted)] hover:text-[var(--learn-text)]',
                        )}
                    >
                        {index + 1}
                    </button>
                ))}
            </div>

            <div className="space-y-2">
                {options.map((option, index) => {
                    const selected = answers[current] === index;
                    return (
                        <button
                            key={index}
                            type="button"
                            onClick={() => setAnswers((previous) => ({ ...previous, [current]: index }))}
                            className={cn(
                                'flex w-full items-center gap-3 rounded-2xl border px-4 py-3 text-left text-sm transition-colors',
                                selected
                                    ? 'border-[#eec369]/45 bg-[#eec369]/10 text-[var(--learn-text)]'
                                    : 'border-[var(--learn-border)] text-[var(--learn-muted)] hover:bg-[var(--learn-hover)] hover:text-[var(--learn-text)]',
                            )}
                        >
                            <span
                                className={cn(
                                    'flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border text-[11px] font-bold',
                                    selected
                                        ? 'border-[#eec369]/50 bg-[var(--learn-accent)] text-[var(--learn-accent-ink)]'
                                        : 'border-[var(--learn-border)]',
                                )}
                            >
                                {String.fromCharCode(65 + index)}
                            </span>
                            {option}
                        </button>
                    );
                })}
            </div>

            <div className="flex items-center justify-between border-t border-[var(--learn-border)] pt-4">
                <button
                    type="button"
                    onClick={() => setCurrent((value) => Math.max(0, value - 1))}
                    disabled={current === 0}
                    className="inline-flex h-9 items-center gap-2 rounded-xl border border-[var(--learn-border)] px-3.5 text-xs font-semibold text-[var(--learn-muted)] hover:bg-[var(--learn-hover)] disabled:opacity-40"
                >
                    <ChevronLeft className="h-4 w-4" />
                    Previous
                </button>
                {current < questions.length - 1 ? (
                    <button
                        type="button"
                        onClick={() => setCurrent((value) => value + 1)}
                        className="inline-flex h-9 items-center gap-2 rounded-xl bg-[var(--learn-text)] px-4 text-xs font-semibold text-[var(--learn-bg)] hover:opacity-90"
                    >
                        Next
                        <ChevronRight className="h-4 w-4" />
                    </button>
                ) : (
                    <button
                        type="button"
                        onClick={submitQuiz}
                        disabled={answeredCount < questions.length}
                        className="inline-flex h-9 items-center gap-2 rounded-xl bg-[var(--learn-accent)] px-4 text-xs font-semibold text-[var(--learn-accent-ink)] disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        Submit quiz ({answeredCount}/{questions.length})
                    </button>
                )}
            </div>
        </div>
    );
}

function AssignmentContent({ lesson, onSubmit }) {
    const [response, setResponse] = useState('');

    return (
        <div className="space-y-5">
            {lesson.description && (
                <p className="text-sm leading-relaxed text-[var(--learn-muted)]">{lesson.description}</p>
            )}

            {Array.isArray(lesson.objectives) && lesson.objectives.length > 0 && (
                <div className="rounded-2xl border border-[var(--learn-border)] bg-[var(--learn-surface-2)] p-4">
                    <p className="text-xs font-semibold text-[var(--learn-text)]">What to complete</p>
                    <ul className="mt-3 space-y-2">
                        {lesson.objectives.map((objective, index) => (
                            <li key={index} className="flex items-start gap-2.5 text-xs text-[var(--learn-muted)]">
                                <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#eec369]/15 text-[9px] font-bold text-[var(--learn-accent-strong)]">
                                    {index + 1}
                                </span>
                                {objective}
                            </li>
                        ))}
                    </ul>
                </div>
            )}

            {lesson.content && (
                <div
                    className="text-sm leading-7 text-[var(--learn-muted)] [&_p]:mb-3"
                    dangerouslySetInnerHTML={{ __html: lesson.content }}
                />
            )}

            <div>
                <label htmlFor="assignment-response" className="text-xs font-semibold text-[var(--learn-text)]">
                    Your response
                </label>
                <textarea
                    id="assignment-response"
                    value={response}
                    onChange={(event) => setResponse(event.target.value)}
                    rows={6}
                    placeholder="Add notes or a link to your completed work…"
                    className="mt-2 w-full resize-y rounded-2xl border border-[var(--learn-border)] bg-[var(--learn-surface-2)] p-4 text-sm text-[var(--learn-text)] outline-none placeholder:text-[var(--learn-muted)] focus:border-[#eec369]/50"
                />
            </div>

            <button
                type="button"
                onClick={onSubmit}
                className="inline-flex h-10 items-center gap-2 rounded-full bg-[var(--learn-accent)] px-5 text-sm font-semibold text-[var(--learn-accent-ink)] hover:-translate-y-0.5"
            >
                <ClipboardList className="h-4 w-4" strokeWidth={1.8} />
                Mark assignment complete
            </button>
        </div>
    );
}

function NotesPanel({ notes, onAddNote, onDeleteNote }) {
    const [draft, setDraft] = useState('');

    function saveNote() {
        const content = draft.trim();
        if (!content) return;
        onAddNote(content);
        setDraft('');
    }

    return (
        <div className="space-y-4">
            <div className="rounded-2xl border border-[var(--learn-border)] bg-[var(--learn-surface-2)] p-4">
                <textarea
                    value={draft}
                    onChange={(event) => setDraft(event.target.value)}
                    rows={3}
                    placeholder="Write something you want to remember…"
                    className="w-full resize-y rounded-xl border border-[var(--learn-border)] bg-[var(--learn-surface)] p-3 text-sm text-[var(--learn-text)] outline-none placeholder:text-[var(--learn-muted)] focus:border-[#eec369]/50"
                />
                <div className="mt-2 flex justify-end">
                    <button
                        type="button"
                        onClick={saveNote}
                        disabled={!draft.trim()}
                        className="inline-flex h-9 items-center rounded-full bg-[var(--learn-accent)] px-4 text-xs font-semibold text-[var(--learn-accent-ink)] disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        Save note
                    </button>
                </div>
            </div>

            {notes.length === 0 ? (
                <EmptyState icon={NotebookPen} title="No notes yet" description="Add a note above to capture an idea from this lesson." />
            ) : (
                <div className="space-y-2">
                    {notes.map((note) => (
                        <div key={note.id} className="group rounded-2xl border border-[var(--learn-border)] p-4">
                            <p className="text-sm leading-relaxed text-[var(--learn-text)]">{note.content}</p>
                            <div className="mt-3 flex items-center justify-between gap-3">
                                <span className="text-[10px] font-medium text-[var(--learn-muted)]">
                                    {note.timestamp
                                        ? new Date(note.timestamp).toLocaleString(undefined, {
                                              month: 'short',
                                              day: 'numeric',
                                              hour: '2-digit',
                                              minute: '2-digit',
                                          })
                                        : ''}
                                </span>
                                <button
                                    type="button"
                                    onClick={() => onDeleteNote(note.id)}
                                    className="text-[11px] font-semibold text-[var(--learn-muted)] opacity-0 transition-opacity hover:text-rose-500 group-hover:opacity-100 focus:opacity-100"
                                >
                                    Delete
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

function ResourcesPanel({ resources }) {
    if (!Array.isArray(resources) || resources.length === 0) {
        return (
            <EmptyState
                icon={FileText}
                title="No resources for this lesson"
                description="Any downloadable material added by your instructor will appear here."
            />
        );
    }

    return (
        <div className="space-y-2">
            {resources.map((resource) => {
                const label = resource.name || resource.title || 'Resource';
                const content = (
                    <>
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#eec369]/15 text-[var(--learn-accent-strong)]">
                            <FileText className="h-4 w-4" strokeWidth={1.8} />
                        </span>
                        <span className="min-w-0 flex-1">
                            <span className="block truncate text-sm font-medium text-[var(--learn-text)]">{label}</span>
                            <span className="block text-[11px] text-[var(--learn-muted)]">
                                {[resource.type, resource.size].filter(Boolean).join(' · ') || 'Course resource'}
                            </span>
                        </span>
                        <ChevronRight className="h-4 w-4 shrink-0 text-[var(--learn-muted)]" strokeWidth={1.8} />
                    </>
                );

                return resource.url ? (
                    <a
                        key={resource.id || label}
                        href={resource.url}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-3 rounded-2xl border border-[var(--learn-border)] p-3 transition-colors hover:bg-[var(--learn-hover)]"
                    >
                        {content}
                    </a>
                ) : (
                    <div key={resource.id || label} className="flex items-center gap-3 rounded-2xl border border-[var(--learn-border)] p-3">
                        {content}
                    </div>
                );
            })}
        </div>
    );
}

function InstructorPanel({ instructor, course }) {
    if (!instructor) {
        return (
            <EmptyState
                icon={GraduationCap}
                title="Instructor details unavailable"
                description="This course does not have public instructor information yet."
            />
        );
    }

    const specialties = Array.isArray(instructor.specialties) ? instructor.specialties.filter(Boolean) : [];

    return (
        <div className="rounded-2xl border border-[var(--learn-border)] bg-[var(--learn-surface-2)] p-5">
            <div className="flex items-center gap-4">
                <Avatar name={instructor.name} src={assetUrl(instructor.avatar)} size="lg" />
                <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-[var(--learn-text)]">{instructor.name}</p>
                    {Number(instructor.rating) > 0 && (
                        <p className="mt-1 flex items-center gap-1.5 text-xs text-[var(--learn-muted)]">
                            <Star className="h-3.5 w-3.5 fill-[#eec369] text-[#eec369]" />
                            {Number(instructor.rating).toFixed(1)} instructor rating
                        </p>
                    )}
                </div>
            </div>

            {instructor.bio && <p className="mt-4 text-sm leading-relaxed text-[var(--learn-muted)]">{instructor.bio}</p>}

            <div className="mt-4 flex flex-wrap gap-4 border-t border-[var(--learn-border)] pt-4">
                <div>
                    <p className="text-sm font-bold text-[var(--learn-text)]">{compactNumber(instructor.courseCount)}</p>
                    <p className="text-[10px] uppercase tracking-wide text-[var(--learn-muted)]">Courses</p>
                </div>
                <div>
                    <p className="text-sm font-bold text-[var(--learn-text)]">{compactNumber(instructor.studentCount)}</p>
                    <p className="text-[10px] uppercase tracking-wide text-[var(--learn-muted)]">Students</p>
                </div>
                {course?.category && (
                    <div>
                        <p className="truncate text-sm font-bold text-[var(--learn-text)]">{course.category}</p>
                        <p className="text-[10px] uppercase tracking-wide text-[var(--learn-muted)]">Category</p>
                    </div>
                )}
            </div>

            {specialties.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-2">
                    {specialties.map((specialty) => (
                        <Pill key={specialty} tone="accent">
                            {specialty}
                        </Pill>
                    ))}
                </div>
            )}
        </div>
    );
}

function DetailTabs({ activeTab, onTabChange, lesson, course, notes, onAddNote, onDeleteNote, instructor }) {
    const resources = lesson.resources || course.resources;

    return (
        <section className="mt-6 overflow-hidden rounded-3xl border border-[var(--learn-border)] bg-[var(--learn-surface)] shadow-[var(--learn-shadow)]">
            <div className="flex gap-1 overflow-x-auto border-b border-[var(--learn-border)] px-3 pt-3 sm:px-5">
                {DEFAULT_TABS.map((tab) => (
                    <button
                        key={tab}
                        type="button"
                        onClick={() => onTabChange(tab)}
                        aria-current={activeTab === tab ? 'true' : undefined}
                        className={cn(
                            'relative shrink-0 px-3.5 pb-3 pt-2 text-xs font-semibold transition-colors',
                            activeTab === tab
                                ? 'text-[var(--learn-accent-strong)]'
                                : 'text-[var(--learn-muted)] hover:text-[var(--learn-text)]',
                        )}
                    >
                        {tab}
                        {activeTab === tab && (
                            <span className="absolute inset-x-2 bottom-0 h-0.5 rounded-full bg-[var(--learn-accent)]" />
                        )}
                    </button>
                ))}
            </div>

            <div className="p-5 sm:p-7">
                {activeTab === 'Overview' && (
                    <div className="space-y-5">
                        <div>
                            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--learn-accent-strong)]">
                                About this lesson
                            </p>
                            <p className="mt-2 text-sm leading-relaxed text-[var(--learn-muted)]">
                                {lesson.description || course.description || 'No additional details have been added for this lesson.'}
                            </p>
                        </div>

                        {Array.isArray(lesson.objectives) && lesson.objectives.length > 0 && (
                            <div>
                                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--learn-accent-strong)]">
                                    Key takeaways
                                </p>
                                <ul className="mt-3 space-y-2.5">
                                    {lesson.objectives.map((objective, index) => (
                                        <li key={index} className="flex items-start gap-3 text-sm text-[var(--learn-muted)]">
                                            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#eec369]/15 text-[10px] font-bold text-[var(--learn-accent-strong)]">
                                                {index + 1}
                                            </span>
                                            {objective}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}

                        {course.description && lesson.description && (
                            <div className="rounded-2xl bg-[var(--learn-surface-2)] p-4">
                                <p className="text-xs font-semibold text-[var(--learn-text)]">About this course</p>
                                <p className="mt-1.5 text-xs leading-relaxed text-[var(--learn-muted)]">{course.description}</p>
                            </div>
                        )}
                    </div>
                )}

                {activeTab === 'Notes' && <NotesPanel notes={notes} onAddNote={onAddNote} onDeleteNote={onDeleteNote} />}
                {activeTab === 'Resources' && <ResourcesPanel resources={resources} />}
                {activeTab === 'Instructor' && <InstructorPanel instructor={instructor} course={course} />}
            </div>
        </section>
    );
}

function RightRail({ course, sections, currentLessonId, completedLessons, completedCount, totalLessons, progressPct, instructor, onSelectLesson }) {
    const currentSection = sections.find((section) => (section.lessons || []).some((lesson) => lesson.id === currentLessonId));

    return (
        <aside className="hidden w-[320px] shrink-0 overflow-y-auto border-l border-[var(--learn-border)] bg-[var(--learn-surface)] xl:block">
            <div className="space-y-5 p-5">
                <section className="rounded-2xl border border-[var(--learn-border)] bg-[var(--learn-surface-2)] p-4">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--learn-muted)]">Your progress</p>
                    <div className="mt-4 flex items-center gap-4">
                        <ProgressRing value={progressPct} size={78} stroke={6} />
                        <div>
                            <p className="text-sm font-semibold text-[var(--learn-text)]">
                                {completedCount}/{totalLessons} lessons
                            </p>
                            <p className="mt-1 text-[11px] leading-relaxed text-[var(--learn-muted)]">
                                {progressPct >= 100 ? 'Course complete — great work!' : 'Mark lessons complete as you go.'}
                            </p>
                        </div>
                    </div>
                </section>

                {currentSection && (
                    <section>
                        <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--learn-muted)]">
                            In this module
                        </p>
                        <div className="space-y-1.5">
                            {(currentSection.lessons || []).map((lesson) => {
                                const Icon = LESSON_ICONS[lesson.type] || FileText;
                                const active = lesson.id === currentLessonId;
                                const done = completedLessons.has(lesson.id);
                                return (
                                    <button
                                        key={lesson.id}
                                        type="button"
                                        onClick={() => onSelectLesson(lesson.id)}
                                        className={cn(
                                            'flex w-full items-center gap-3 rounded-xl p-2.5 text-left transition-colors',
                                            active ? 'bg-[#eec369]/10' : 'hover:bg-[var(--learn-hover)]',
                                        )}
                                    >
                                        <span
                                            className={cn(
                                                'flex h-7 w-7 shrink-0 items-center justify-center rounded-lg',
                                                done
                                                    ? 'bg-emerald-500/15 text-emerald-500'
                                                    : active
                                                      ? 'bg-[#eec369]/20 text-[var(--learn-accent-strong)]'
                                                      : 'bg-[var(--learn-hover)] text-[var(--learn-muted)]',
                                            )}
                                        >
                                            {done ? <Check className="h-3.5 w-3.5" /> : <Icon className="h-3.5 w-3.5" />}
                                        </span>
                                        <span className="min-w-0 flex-1">
                                            <span className="block truncate text-xs font-medium text-[var(--learn-text)]">{lesson.title}</span>
                                            <span className="block text-[10px] text-[var(--learn-muted)]">{formatDuration(lesson.duration)}</span>
                                        </span>
                                    </button>
                                );
                            })}
                        </div>
                    </section>
                )}

                <section>
                    <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--learn-muted)]">Instructor</p>
                    {instructor ? (
                        <div className="rounded-2xl border border-[var(--learn-border)] p-4">
                            <div className="flex items-center gap-3">
                                <Avatar name={instructor.name} src={assetUrl(instructor.avatar)} size="md" />
                                <div className="min-w-0">
                                    <p className="truncate text-xs font-semibold text-[var(--learn-text)]">{instructor.name}</p>
                                    <p className="mt-0.5 flex items-center gap-1 text-[10px] text-[var(--learn-muted)]">
                                        <Star className="h-3 w-3 fill-[#eec369] text-[#eec369]" />
                                        {Number(instructor.rating || 0).toFixed(1)}
                                    </p>
                                </div>
                            </div>
                            {instructor.bio && (
                                <p className="mt-3 line-clamp-3 text-[11px] leading-relaxed text-[var(--learn-muted)]">
                                    {instructor.bio}
                                </p>
                            )}
                            <Link
                                href={`/courses/${course.slug || ''}`}
                                className="mt-3 inline-flex items-center gap-1.5 text-[11px] font-semibold text-[var(--learn-accent-strong)] hover:underline"
                            >
                                View course overview
                                <ChevronRight className="h-3.5 w-3.5" />
                            </Link>
                        </div>
                    ) : (
                        <EmptyState icon={GraduationCap} title="No instructor details" />
                    )}
                </section>

                <section className="flex items-center gap-3 rounded-2xl bg-[#eec369]/10 p-4">
                    <Award className="h-5 w-5 shrink-0 text-[var(--learn-accent-strong)]" strokeWidth={1.8} />
                    <p className="text-[11px] leading-relaxed text-[var(--learn-muted)]">
                        Finish every lesson to keep your certificate eligibility on track.
                    </p>
                </section>
            </div>
        </aside>
    );
}

export default function Player() {
    const { props } = usePage();
    const course = props.course || {};
    const sections = Array.isArray(props.sections) ? props.sections : [];
    const allLessons = useMemo(() => sections.flatMap((section) => section.lessons || []), [sections]);
    const enrollment = props.enrollment || null;
    const serverProgress = props.progress || null;
    const lessonStorageKey = `cortex_completed_lessons:${course.slug || 'course'}`;
    const notesStorageKey = `cortex_notes:${course.slug || 'course'}`;
    const progressSynced = useRef(false);
    const contentRef = useRef(null);
    const [theme, toggleTheme] = useLearnTheme();
    const isDark = theme === 'dark';

    const [currentLessonId, setCurrentLessonId] = useState(
        () => props.currentLesson?.id ?? allLessons[0]?.id ?? null,
    );
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
    const [activeTab, setActiveTab] = useState('Overview');
    const [completedLessons, setCompletedLessons] = useState(() => {
        if (enrollment && serverProgress) {
            const count = Math.max(0, Number(serverProgress.completedLessons) || 0);
            return new Set(allLessons.slice(0, count).map((lesson) => lesson.id));
        }
        try {
            const stored = JSON.parse(localStorage.getItem(lessonStorageKey) || '[]');
            return new Set(Array.isArray(stored) ? stored : []);
        } catch {
            return new Set();
        }
    });
    const [notes, setNotes] = useState(() => {
        try {
            const stored = JSON.parse(localStorage.getItem(notesStorageKey) || '[]');
            return Array.isArray(stored) ? stored : [];
        } catch {
            return [];
        }
    });

    const currentLesson = useMemo(
        () => allLessons.find((lesson) => lesson.id === currentLessonId) || allLessons[0] || null,
        [allLessons, currentLessonId],
    );
    const currentIndex = useMemo(
        () => allLessons.findIndex((lesson) => lesson.id === currentLesson?.id),
        [allLessons, currentLesson],
    );
    const completedCount = useMemo(
        () => allLessons.filter((lesson) => completedLessons.has(lesson.id)).length,
        [allLessons, completedLessons],
    );
    const progressPct = useMemo(
        () => (allLessons.length ? (completedCount / allLessons.length) * 100 : 0),
        [completedCount, allLessons.length],
    );
    const totalLessons = allLessons.length;

    useEffect(() => {
        try {
            localStorage.setItem(lessonStorageKey, JSON.stringify([...completedLessons]));
        } catch {
            // Ignore storage restrictions.
        }
    }, [completedLessons, lessonStorageKey]);

    useEffect(() => {
        try {
            localStorage.setItem(notesStorageKey, JSON.stringify(notes));
        } catch {
            // Ignore storage restrictions.
        }
    }, [notes, notesStorageKey]);

    useEffect(() => {
        if (!enrollment?.updateUrl || allLessons.length === 0) return undefined;
        if (!progressSynced.current) {
            progressSynced.current = true;
            return undefined;
        }

        const percentage = Math.round((completedCount / allLessons.length) * 100);
        const timer = setTimeout(() => {
            router.patch(
                enrollment.updateUrl,
                { progress: percentage },
                { preserveScroll: true, preserveState: true, replace: true },
            );
        }, 500);

        return () => clearTimeout(timer);
    }, [completedCount, enrollment?.updateUrl, allLessons.length]);

    const handleSelectLesson = useCallback((id) => {
        setCurrentLessonId(id);
        setActiveTab('Overview');
        contentRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
    }, []);

    const handleToggleComplete = useCallback(() => {
        if (!currentLessonId) return;
        setCompletedLessons((previous) => {
            const next = new Set(previous);
            if (next.has(currentLessonId)) next.delete(currentLessonId);
            else next.add(currentLessonId);
            return next;
        });
    }, [currentLessonId]);

    const handlePrev = useCallback(() => {
        if (currentIndex > 0) handleSelectLesson(allLessons[currentIndex - 1].id);
    }, [allLessons, currentIndex, handleSelectLesson]);

    const handleNext = useCallback(() => {
        if (currentIndex >= 0 && currentIndex < allLessons.length - 1) {
            handleSelectLesson(allLessons[currentIndex + 1].id);
        }
    }, [allLessons, currentIndex, handleSelectLesson]);

    const handleAddNote = useCallback((content) => {
        setNotes((previous) => [
            { id: `note_${Date.now()}`, content, timestamp: new Date().toISOString() },
            ...previous,
        ]);
    }, []);

    const handleDeleteNote = useCallback((id) => {
        setNotes((previous) => previous.filter((note) => note.id !== id));
    }, []);

    useEffect(() => {
        function onKeyDown(event) {
            const target = event.target;
            if (
                target instanceof HTMLElement &&
                (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable)
            ) {
                return;
            }
            if (event.key === 'ArrowLeft') handlePrev();
            if (event.key === 'ArrowRight') handleNext();
        }

        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, [handlePrev, handleNext]);

    function renderLessonContent() {
        if (!currentLesson) {
            return (
                <EmptyState
                    icon={Play}
                    title="No lesson selected"
                    description="Choose a lesson from the course outline to start learning."
                />
            );
        }

        switch (currentLesson.type) {
            case 'video':
                return <VideoContent lesson={currentLesson} />;
            case 'quiz':
                return <QuizContent lesson={currentLesson} onComplete={handleToggleComplete} />;
            case 'assignment':
                return <AssignmentContent lesson={currentLesson} onSubmit={handleToggleComplete} />;
            case 'article':
            default:
                return <ArticleContent lesson={currentLesson} />;
        }
    }

    return (
        <div
            className="flex h-screen flex-col overflow-hidden"
            style={{ backgroundColor: 'var(--learn-bg)', color: 'var(--learn-text)', ...themeVariables(isDark) }}
        >
            <Head title={course.title || 'Course'} />

            <a
                href="#lesson-main"
                className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[80] focus:rounded-lg focus:bg-[var(--learn-text)] focus:px-3 focus:py-2 focus:text-sm focus:font-semibold focus:text-[var(--learn-bg)]"
            >
                Skip to lesson content
            </a>

            <TopBar
                course={course}
                progressPct={progressPct}
                isDark={isDark}
                onToggleTheme={toggleTheme}
                onOpenSidebar={() => setSidebarOpen(true)}
                collapsed={sidebarCollapsed}
                onToggleCollapse={() => setSidebarCollapsed((value) => !value)}
            />

            <div className="flex min-h-0 flex-1">
                <CurriculumSidebar
                    course={course}
                    sections={sections}
                    currentLessonId={currentLesson?.id}
                    completedLessons={completedLessons}
                    completedCount={completedCount}
                    totalLessons={totalLessons}
                    progressPct={progressPct}
                    onSelectLesson={handleSelectLesson}
                    collapsed={sidebarCollapsed}
                    onToggleCollapse={() => setSidebarCollapsed(false)}
                    mobileOpen={sidebarOpen}
                    onCloseMobile={() => setSidebarOpen(false)}
                />

                <main id="lesson-main" ref={contentRef} className="min-w-0 flex-1 overflow-y-auto">
                    <div className="mx-auto w-full max-w-[1040px] px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
                        {currentLesson ? (
                            <>
                                <LessonHeader
                                    lesson={currentLesson}
                                    index={Math.max(0, currentIndex)}
                                    total={totalLessons}
                                    isComplete={completedLessons.has(currentLesson.id)}
                                    onToggleComplete={handleToggleComplete}
                                    onPrev={handlePrev}
                                    onNext={handleNext}
                                    hasPrev={currentIndex > 0}
                                    hasNext={currentIndex < totalLessons - 1}
                                />

                                <div className="mt-5 rounded-3xl border border-[var(--learn-border)] bg-[var(--learn-surface)] p-5 shadow-[var(--learn-shadow)] sm:p-7">
                                    <div className="mb-5 flex items-center gap-2 border-b border-[var(--learn-border)] pb-4">
                                        <Sparkles className="h-4 w-4 text-[var(--learn-accent-strong)]" strokeWidth={1.8} />
                                        <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--learn-muted)]">
                                            Lesson content
                                        </p>
                                    </div>
                                    {renderLessonContent()}
                                </div>

                                <DetailTabs
                                    activeTab={activeTab}
                                    onTabChange={setActiveTab}
                                    lesson={currentLesson}
                                    course={course}
                                    notes={notes}
                                    onAddNote={handleAddNote}
                                    onDeleteNote={handleDeleteNote}
                                    instructor={course.instructor}
                                />
                            </>
                        ) : (
                            <EmptyState
                                icon={BookOpen}
                                title="This course has no lessons yet"
                                description="Lessons added by your instructor will appear here."
                                className="mt-10 py-16"
                            />
                        )}
                    </div>
                </main>

                <RightRail
                    course={course}
                    sections={sections}
                    currentLessonId={currentLesson?.id}
                    completedLessons={completedLessons}
                    completedCount={completedCount}
                    totalLessons={totalLessons}
                    progressPct={progressPct}
                    instructor={course.instructor}
                    onSelectLesson={handleSelectLesson}
                />
            </div>
        </div>
    );
}
