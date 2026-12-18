import { Head, Link, router } from '@inertiajs/react';
import { useState } from 'react';
import {
    AlertCircle,
    ArrowRight,
    Award,
    CalendarRange,
    Download,
    MessageSquare,
    Sparkles,
} from 'lucide-react';
import DashboardLayout from '../../Layouts/DashboardLayout';
import PageHeader from '../../Components/dashboard/PageHeader';
import StatCard from '../../Components/dashboard/StatCard';
import Panel from '../../Components/dashboard/Panel';
import { BarChart, DonutChart, LineChart } from '../../Components/dashboard/Charts';
import StatusPill from '../../Components/dashboard/StatusPill';
import Avatar from '../../Components/ui/Avatar';

function timeAgo(iso) {
    if (!iso) return '—';
    const seconds = Math.max(1, Math.floor((Date.now() - new Date(iso).getTime()) / 1000));
    if (seconds < 60) return `${seconds}s ago`;
    if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
    if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
    if (seconds < 604800) return `${Math.floor(seconds / 86400)}d ago`;
    return new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
}

function EmptyRow({ children }) {
    return <p className="py-8 text-center text-sm text-[var(--dash-muted,#6f6e69)]">{children}</p>;
}

export default function Admin({ dashboard }) {
    const { stats, charts, coursePerformance, latestEnrollments, latestEnquiries, recentActivity, pendingActions, ranges, range, rangeLabel } = dashboard;
    const [activeRange, setActiveRange] = useState(range || '30d');
    const [loadingRange, setLoadingRange] = useState(false);

    const applyRange = (nextRange) => {
        setActiveRange(nextRange);
        setLoadingRange(true);
        router.get('/admin/dashboard', { range: nextRange }, {
            preserveState: true,
            preserveScroll: true,
            replace: true,
            only: ['dashboard'],
            onFinish: () => setLoadingRange(false),
        });
    };

    return (
        <DashboardLayout title="Dashboard">
            <Head title="Admin Dashboard" />

            <div className="space-y-6">
                <PageHeader
                    eyebrow={new Date().toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })}
                    title="Platform overview"
                    description="Track enrollments, revenue, enquiries, and certificates across the academy."
                    breadcrumbs={[{ label: 'Admin', href: '/admin/dashboard' }, { label: 'Dashboard' }]}
                    actions={
                        <>
                            <Link href="/admin/reports" className="inline-flex h-10 items-center gap-2 rounded-xl border border-[var(--dash-border,rgba(0,0,0,0.1))] bg-[var(--dash-surface,#fff)] px-3.5 text-sm font-semibold text-[var(--dash-text,#23231e)] transition-colors hover:bg-[var(--dash-hover,rgba(0,0,0,0.03))]">
                                <Download className="h-4 w-4" /> Reports
                            </Link>
                            <Link href="/admin/certificates" className="inline-flex h-10 items-center gap-2 rounded-xl bg-body px-3.5 text-sm font-semibold text-white transition-colors hover:bg-body/90">
                                <Award className="h-4 w-4" /> Issue certificate
                            </Link>
                        </>
                    }
                />

                <div className="flex flex-col gap-3 rounded-2xl border border-[var(--dash-border,rgba(0,0,0,0.07))] bg-[var(--dash-surface,#fff)] p-3 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-center gap-2 text-sm text-[var(--dash-muted,#6f6e69)]">
                        <CalendarRange className="h-4 w-4" />
                        <span>Showing: <span className="font-semibold text-[var(--dash-text,#23231e)]">{rangeLabel || 'Last 30 days'}</span></span>
                        {loadingRange && <span className="text-xs text-violet">Updating...</span>}
                    </div>
                    <div className="flex flex-wrap gap-1.5" role="group" aria-label="Date range filter">
                        {(ranges || []).map((r) => (
                            <button
                                key={r.value}
                                type="button"
                                onClick={() => applyRange(r.value)}
                                className={`h-9 rounded-lg px-3 text-xs font-semibold transition-colors ${
                                    activeRange === r.value
                                        ? 'bg-body text-white'
                                        : 'border border-[var(--dash-border,rgba(0,0,0,0.1))] text-[var(--dash-muted,#6f6e69)] hover:text-[var(--dash-text,#23231e)]'
                                }`}
                            >
                                {r.label}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                    {(stats || []).map((stat) => (
                        <StatCard key={stat.id} stat={stat} />
                    ))}
                </div>

                {pendingActions?.some((a) => a.count > 0) && (
                    <Panel title="Needs attention" description="Items that may need your action.">
                        <div className="grid gap-3 sm:grid-cols-3">
                            {pendingActions.map((action) => (
                                <Link key={action.label} href={action.href} className="flex items-center gap-3 rounded-xl border border-[var(--dash-border,rgba(0,0,0,0.08))] p-3 transition-colors hover:bg-[var(--dash-hover,rgba(0,0,0,0.02))]">
                                    <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${action.count > 0 ? 'bg-amber-100 text-amber-700' : 'bg-[var(--dash-hover,rgba(0,0,0,0.04))] text-[var(--dash-muted,#6f6e69)]'}`}>
                                        <AlertCircle className="h-5 w-5" />
                                    </span>
                                    <span className="min-w-0 flex-1">
                                        <span className="block text-sm font-semibold text-[var(--dash-text,#23231e)]">{action.count}</span>
                                        <span className="block text-xs text-[var(--dash-muted,#6f6e69)]">{action.label}</span>
                                    </span>
                                    <ArrowRight className="h-4 w-4 text-[var(--dash-muted,#6f6e69)]" />
                                </Link>
                            ))}
                        </div>
                    </Panel>
                )}

                <div className="grid gap-5 xl:grid-cols-3">
                    <Panel
                        className="xl:col-span-2"
                        title="Enrollments over time"
                        description="Enrollments, completions, and certificates in the selected period."
                        action={<span className="inline-flex items-center gap-1.5 rounded-full bg-violet/[0.07] px-2.5 py-1 text-[11px] font-semibold text-violet"><Sparkles className="h-3.5 w-3.5" /> Live data</span>}
                    >
                        <LineChart
                            labels={charts.months}
                            height={260}
                            series={[
                                { name: 'Enrollments', data: charts.enrollments, color: '#982cdc' },
                                { name: 'Completions', data: charts.completions, color: '#34d399' },
                                { name: 'Certificates', data: charts.certificates, color: '#eec369' },
                            ]}
                        />
                    </Panel>

                    <Panel title="Enquiry status" description="Where enquiries stand right now.">
                        <DonutChart data={charts.enquiryStatus || []} size={160} thickness={18} centerLabel="total" />
                    </Panel>
                </div>

                <div className="grid gap-5 xl:grid-cols-2">
                    <Panel title="Revenue by course" description="Estimated revenue (enrollments × price) in the selected period.">
                        <BarChart
                            labels={(charts.revenueByCourse || []).map((d) => (d.label.length > 14 ? `${d.label.slice(0, 14)}…` : d.label))}
                            values={(charts.revenueByCourse || []).map((d) => d.value)}
                            color="#34d399"
                            height={240}
                        />
                        {(charts.revenueByCourse || []).length === 0 && <EmptyRow>No revenue data for this period.</EmptyRow>}
                    </Panel>

                    <Panel title="Course categories" description="How your course catalog is distributed.">
                        <DonutChart
                            data={(charts.categorySplit || []).map((d, i) => ({ ...d, color: ['#982cdc', '#eec369', '#34d399', '#38bdf8', '#fb7185', '#f59e0b'][i % 6] }))}
                            size={160}
                            thickness={18}
                            centerLabel="courses"
                        />
                        {(charts.categorySplit || []).length === 0 && <EmptyRow>No categories yet.</EmptyRow>}
                    </Panel>
                </div>

                <div className="grid gap-5 xl:grid-cols-3">
                    <Panel
                        className="xl:col-span-2"
                        title="Course performance"
                        description="Top courses ranked by enrollments."
                        action={<Link href="/admin/courses" className="inline-flex items-center gap-1 text-xs font-semibold text-violet hover:underline">All courses <ArrowRight className="h-3.5 w-3.5" /></Link>}
                        bodyClassName="p-0"
                    >
                        <div className="overflow-x-auto">
                            <table className="w-full min-w-[680px] text-left text-sm">
                                <thead>
                                    <tr className="border-b border-[var(--dash-border,rgba(0,0,0,0.06))] bg-[var(--dash-hover,rgba(0,0,0,0.02))] text-[11px] uppercase tracking-[0.12em] text-[var(--dash-muted,#6f6e69)]">
                                        <th className="px-5 py-3 font-semibold">Course</th>
                                        <th className="px-4 py-3 font-semibold">Instructor</th>
                                        <th className="px-4 py-3 font-semibold">Enrollments</th>
                                        <th className="px-4 py-3 font-semibold">Avg. progress</th>
                                        <th className="px-4 py-3 font-semibold">Rating</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {coursePerformance.map((course) => (
                                        <tr key={course.id} className="border-b border-[var(--dash-border,rgba(0,0,0,0.05))] last:border-0 hover:bg-[var(--dash-hover,rgba(0,0,0,0.015))]">
                                            <td className="px-5 py-3.5">
                                                <p className="font-medium text-[var(--dash-text,#23231e)]">{course.title}</p>
                                                <p className="text-xs text-[var(--dash-muted,#6f6e69)]">{course.category || 'Uncategorised'}</p>
                                            </td>
                                            <td className="px-4 py-3.5 text-[var(--dash-muted,#6f6e69)]">{course.instructor || '—'}</td>
                                            <td className="px-4 py-3.5 font-semibold text-[var(--dash-text,#23231e)]">{course.enrollments}</td>
                                            <td className="px-4 py-3.5">
                                                <div className="flex items-center gap-2">
                                                    <div className="h-1.5 w-20 overflow-hidden rounded-full bg-black/[0.06]">
                                                        <div className="h-full rounded-full bg-violet" style={{ width: `${Math.min(100, course.avgProgress)}%` }} />
                                                    </div>
                                                    <span className="text-xs text-[var(--dash-muted,#6f6e69)]">{course.avgProgress}%</span>
                                                </div>
                                            </td>
                                            <td className="px-4 py-3.5 text-[var(--dash-muted,#6f6e69)]">{course.rating ? course.rating.toFixed(1) : '—'}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                            {coursePerformance.length === 0 && <EmptyRow>No course data yet.</EmptyRow>}
                        </div>
                    </Panel>

                    <Panel title="Recent activity" description="Latest platform events." action={<Link href="/admin/reports" className="text-xs font-semibold text-violet hover:underline">Reports</Link>}>
                        <ol className="relative space-y-4 before:absolute before:bottom-1 before:left-[7px] before:top-1 before:w-px before:bg-[var(--dash-border,rgba(0,0,0,0.08))]">
                            {(recentActivity || []).slice(0, 8).map((item) => (
                                <li key={item.id} className="relative flex gap-3 pl-6">
                                    <span className="absolute left-0 top-1.5 h-3.5 w-3.5 rounded-full border-2 border-[var(--dash-surface,#fff)] bg-violet shadow-[0_0_0_1px_rgba(152,44,220,0.25)]" />
                                    <div className="min-w-0">
                                        <p className="text-sm leading-snug text-[var(--dash-text,#23231e)]">{item.description}</p>
                                        <p className="mt-0.5 text-[11px] text-[var(--dash-muted,#6f6e69)]">{timeAgo(item.createdAt)}</p>
                                    </div>
                                </li>
                            ))}
                        </ol>
                        {(recentActivity || []).length === 0 && <EmptyRow>No activity recorded yet.</EmptyRow>}
                    </Panel>
                </div>

                <div className="grid gap-5 xl:grid-cols-2">
                    <Panel title="Latest enrollments" description="Most recent student course registrations." action={<Link href="/admin/enrollments" className="inline-flex items-center gap-1 text-xs font-semibold text-violet hover:underline">Manage <ArrowRight className="h-3.5 w-3.5" /></Link>} bodyClassName="p-0">
                        <ul className="divide-y divide-[var(--dash-border,rgba(0,0,0,0.05))]">
                            {latestEnrollments.map((e) => (
                                <li key={e.id} className="flex items-center gap-3 px-5 py-3.5">
                                    <Avatar name={e.student} size="sm" />
                                    <div className="min-w-0 flex-1">
                                        <p className="truncate text-sm font-medium text-[var(--dash-text,#23231e)]">{e.student}</p>
                                        <p className="truncate text-xs text-[var(--dash-muted,#6f6e69)]">{e.course}</p>
                                    </div>
                                    <div className="shrink-0 text-right">
                                        <StatusPill status={e.status} />
                                        <p className="mt-1 text-[11px] text-[var(--dash-muted,#6f6e69)]">{timeAgo(e.createdAt)}</p>
                                    </div>
                                </li>
                            ))}
                        </ul>
                        {latestEnrollments.length === 0 && <EmptyRow>No enrollments yet.</EmptyRow>}
                    </Panel>

                    <Panel title="Latest enquiries" description="Prospective students needing follow-up." action={<Link href="/admin/enquiries" className="inline-flex items-center gap-1 text-xs font-semibold text-violet hover:underline">Inbox <ArrowRight className="h-3.5 w-3.5" /></Link>} bodyClassName="p-0">
                        <ul className="divide-y divide-[var(--dash-border,rgba(0,0,0,0.05))]">
                            {latestEnquiries.map((e) => (
                                <li key={e.id} className="flex items-center gap-3 px-5 py-3.5">
                                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
                                        <MessageSquare className="h-4 w-4" />
                                    </span>
                                    <div className="min-w-0 flex-1">
                                        <p className="truncate text-sm font-medium text-[var(--dash-text,#23231e)]">{e.name}</p>
                                        <p className="truncate text-xs text-[var(--dash-muted,#6f6e69)]">{e.program || 'General enquiry'}</p>
                                    </div>
                                    <div className="shrink-0 text-right">
                                        <StatusPill status={e.status} />
                                        <p className="mt-1 text-[11px] text-[var(--dash-muted,#6f6e69)]">{timeAgo(e.createdAt)}</p>
                                    </div>
                                </li>
                            ))}
                        </ul>
                        {latestEnquiries.length === 0 && <EmptyRow>No enquiries yet.</EmptyRow>}
                    </Panel>
                </div>
            </div>
        </DashboardLayout>
    );
}
