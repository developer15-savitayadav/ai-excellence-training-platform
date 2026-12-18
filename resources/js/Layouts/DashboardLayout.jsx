import { isValidElement, useEffect, useMemo, useRef, useState } from 'react';
import { Link, router, usePage } from '@inertiajs/react';
import {
    Award,
    BarChart3,
    Bell,
    BookOpen,
    ChevronLeft,
    ChevronRight,
    Command,
    ExternalLink,
    GraduationCap,
    Heart,
    Layers,
    LayoutDashboard,
    LogOut,
    Menu,
    MessageSquare,
    Moon,
    Search,
    Settings,
    Sun,
    UserRound,
    Users,
    X,
} from 'lucide-react';
import Avatar from '../Components/ui/Avatar';
import ToastContainer, { useToast } from '../Components/ui/Toast';

const ADMIN_NAV = [
    {
        section: 'Overview',
        items: [
            { name: 'Dashboard', href: '/admin/dashboard', icon: LayoutDashboard, exact: true },
            { name: 'Reports', href: '/admin/reports', icon: BarChart3 },
        ],
    },
    {
        section: 'Management',
        items: [
            { name: 'Students', href: '/admin/students', icon: Users },
            { name: 'Trainers', href: '/admin/trainers', icon: GraduationCap },
            { name: 'Courses', href: '/admin/courses', icon: BookOpen },
            { name: 'Enrollments', href: '/admin/enrollments', icon: Layers },
            { name: 'Certificates', href: '/admin/certificates', icon: Award },
            { name: 'Enquiries', href: '/admin/enquiries', icon: MessageSquare },
        ],
    },
];

const STUDENT_NAV = [
    {
        section: 'Overview',
        items: [
            { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard, exact: true },
            { name: 'Notifications', href: '/notifications', icon: Bell },
        ],
    },
    {
        section: 'Learning',
        items: [
            { name: 'My Learning', href: '/my-learning', icon: BookOpen },
            { name: 'Certificates', href: '/my-certificates', icon: Award },
            { name: 'Wishlist', href: '/wishlist', icon: Heart },
        ],
    },
];

const INSTRUCTOR_NAV = [
    {
        section: 'Overview',
        items: [
            { name: 'Dashboard', href: '/instructor/dashboard', icon: LayoutDashboard, exact: true },
        ],
    },
    {
        section: 'Teaching',
        items: [
            { name: 'My Courses', href: '/instructor/dashboard#courses', icon: BookOpen, base: '/instructor/dashboard' },
            { name: 'My Students', href: '/instructor/dashboard#students', icon: Users, base: '/instructor/dashboard' },
            { name: 'Profile', href: '/profile', icon: Settings },
        ],
    },
];

function navFor(user) {
    if (user?.is_admin) return ADMIN_NAV;
    if (user?.role === 'instructor' || user?.is_instructor) return INSTRUCTOR_NAV;
    return STUDENT_NAV;
}

function flatItems(groups) {
    return groups.flatMap((g) => g.items.map((i) => ({ ...i, section: g.section })));
}

function iconComponent(icon) {
    if (typeof icon === 'function') return icon;
    if (isValidElement(icon)) return function StaticIcon() { return icon; };
    if (typeof icon === 'string' || typeof icon === 'number') return function TextIcon() { return <span>{icon}</span>; };
    return LayoutDashboard;
}

function isActive(item, pathname) {
    const path = (item.base || item.href.split('#')[0]).split('?')[0];
    if (item.exact) return pathname === path;
    return pathname === path || pathname.startsWith(`${path}/`);
}

function usePersisted(key, fallback) {
    const [value, setValue] = useState(() => {
        if (typeof window === 'undefined') return fallback;
        try {
            const raw = localStorage.getItem(key);
            return raw == null ? fallback : JSON.parse(raw);
        } catch {
            return fallback;
        }
    });
    useEffect(() => {
        try { localStorage.setItem(key, JSON.stringify(value)); } catch {}
    }, [key, value]);
    return [value, setValue];
}

function Brand({ compact = false }) {
    return (
        <Link href="/" className="flex items-center gap-2.5" aria-label="Go to homepage">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#23231e] text-[10px] font-bold tracking-tight text-[#eec369] shadow-sm">
                AI
            </span>
            {!compact && (
                <span className="min-w-0">
                    <span className="block truncate font-display text-sm font-bold leading-tight text-[var(--dash-text)]">AI Excellence</span>
                    <span className="block text-[10px] uppercase tracking-[0.18em] text-[var(--dash-muted)]">Academy</span>
                </span>
            )}
        </Link>
    );
}

function SidebarContent({ user, groups, pathname, onNavigate, collapsed, onToggleCollapse, unread }) {
    const role = user?.is_admin ? 'Administrator' : user?.role === 'instructor' ? 'Instructor' : 'Student';

    return (
        <div className="flex h-full flex-col">
            <div className={`flex h-16 items-center border-b border-[var(--dash-border)] ${collapsed ? 'justify-center px-2' : 'justify-between px-4'}`}>
                <Brand compact={collapsed} />
                {!collapsed && (
                    <button
                        type="button"
                        onClick={onToggleCollapse}
                        className="hidden h-8 w-8 items-center justify-center rounded-lg text-[var(--dash-muted)] hover:bg-[var(--dash-hover)] hover:text-[var(--dash-text)] lg:flex"
                        aria-label="Collapse sidebar"
                        title="Collapse sidebar"
                    >
                        <ChevronLeft className="h-4 w-4" />
                    </button>
                )}
            </div>

            {collapsed ? (
                <div className="hidden justify-center px-2 pt-3 lg:flex">
                    <button
                        type="button"
                        onClick={onToggleCollapse}
                        className="flex h-8 w-8 items-center justify-center rounded-lg text-[var(--dash-muted)] hover:bg-[var(--dash-hover)] hover:text-[var(--dash-text)]"
                        aria-label="Expand sidebar"
                        title="Expand sidebar"
                    >
                        <ChevronRight className="h-4 w-4" />
                    </button>
                </div>
            ) : (
                <div className="mx-3 mt-4 flex items-center gap-3 rounded-xl bg-[var(--dash-hover)] px-3 py-3">
                    <Avatar name={user?.name || ''} src={user?.avatar} size="md" />
                    <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-semibold text-[var(--dash-text)]">{user?.name}</p>
                        <p className="truncate text-[11px] text-[var(--dash-muted)]">{role}</p>
                    </div>
                </div>
            )}

            <nav className="mt-4 flex-1 space-y-4 overflow-y-auto px-3 pb-4" aria-label="Dashboard navigation">
                {groups.map((group) => (
                    <div key={group.section}>
                        {!collapsed && (
                            <p className="mb-2 px-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--dash-muted)]">
                                {group.section}
                            </p>
                        )}
                        <div className="space-y-1">
                            {group.items.map((item) => {
                                const active = isActive(item, pathname);
                                const Icon = iconComponent(item.icon);
                                const showUnread = item.name === 'Notifications' && unread > 0;
                                return (
                                    <Link
                                        key={item.name + item.href}
                                        href={item.href}
                                        onClick={onNavigate}
                                        title={collapsed ? item.name : undefined}
                                        aria-current={active ? 'page' : undefined}
                                        className={[
                                            'group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors',
                                            active
                                                ? 'bg-violet/[0.10] text-violet shadow-[inset_0_0_0_1px_rgba(152,44,220,0.10)]'
                                                : 'text-[var(--dash-muted)] hover:bg-[var(--dash-hover)] hover:text-[var(--dash-text)]',
                                            collapsed ? 'justify-center' : '',
                                        ].join(' ')}
                                    >
                                        <Icon className={`h-[18px] w-[18px] shrink-0 ${active ? 'text-violet' : ''}`} strokeWidth={1.8} />
                                        {!collapsed && <span className="truncate">{item.name}</span>}
                                        {showUnread && !collapsed && (
                                            <span className="ml-auto rounded-full bg-danger px-1.5 py-0.5 text-[10px] font-bold text-white">{unread > 9 ? '9+' : unread}</span>
                                        )}
                                        {showUnread && collapsed && (
                                            <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-danger" />
                                        )}
                                    </Link>
                                );
                            })}
                        </div>
                    </div>
                ))}

                <div className="pt-1">
                    <Link
                        href="/"
                        onClick={onNavigate}
                        title={collapsed ? 'View website' : undefined}
                        className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-[var(--dash-muted)] transition-colors hover:bg-[var(--dash-hover)] hover:text-[var(--dash-text)] ${collapsed ? 'justify-center' : ''}`}
                    >
                        <ExternalLink className="h-[18px] w-[18px] shrink-0" strokeWidth={1.8} />
                        {!collapsed && 'View website'}
                    </Link>
                </div>
            </nav>

            <div className="border-t border-[var(--dash-border)] p-3">
                <Link
                    href="/profile"
                    onClick={onNavigate}
                    title={collapsed ? 'Account settings' : undefined}
                    className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-[var(--dash-muted)] transition-colors hover:bg-[var(--dash-hover)] hover:text-[var(--dash-text)] ${collapsed ? 'justify-center' : ''}`}
                >
                    <UserRound className="h-[18px] w-[18px]" strokeWidth={1.8} />
                    {!collapsed && 'Account settings'}
                </Link>
                <button
                    type="button"
                    onClick={() => router.post('/logout')}
                    title={collapsed ? 'Log out' : undefined}
                    className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-[var(--dash-muted)] transition-colors hover:bg-rose-50 hover:text-danger ${collapsed ? 'justify-center' : ''}`}
                >
                    <LogOut className="h-[18px] w-[18px]" strokeWidth={1.8} />
                    {!collapsed && 'Log out'}
                </button>
            </div>
        </div>
    );
}

function CommandPalette({ open, onClose, groups, user }) {
    const [query, setQuery] = useState('');
    const inputRef = useRef(null);

    useEffect(() => {
        if (open) {
            setQuery('');
            setTimeout(() => inputRef.current?.focus(), 30);
        }
    }, [open]);

    useEffect(() => {
        if (!open) return;
        const onKey = (e) => { if (e.key === 'Escape') onClose(); };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [open, onClose]);

    const items = useMemo(() => {
        const base = flatItems(groups).map((i) => ({ ...i, kind: 'Page' }));
        const extras = user?.is_admin
            ? [
                { name: 'Search students', href: '/admin/students', icon: Users, kind: 'Action', section: 'Quick actions' },
                { name: 'Search courses', href: '/admin/courses', icon: BookOpen, kind: 'Action', section: 'Quick actions' },
                { name: 'Search enquiries', href: '/admin/enquiries?status=new', icon: MessageSquare, kind: 'Action', section: 'Quick actions' },
                { name: 'Issue certificate', href: '/admin/certificates', icon: Award, kind: 'Action', section: 'Quick actions' },
            ]
            : [
                { name: 'Browse courses', href: '/courses', icon: BookOpen, kind: 'Action', section: 'Quick actions' },
                { name: 'My certificates', href: '/my-certificates', icon: Award, kind: 'Action', section: 'Quick actions' },
                { name: 'Continue learning', href: '/my-learning', icon: BookOpen, kind: 'Action', section: 'Quick actions' },
            ];
        const all = [...base, ...extras];
        const q = query.trim().toLowerCase();
        if (!q) return all.slice(0, 10);
        return all.filter((i) => `${i.name} ${i.section} ${i.kind}`.toLowerCase().includes(q)).slice(0, 10);
    }, [groups, query, user?.is_admin]);

    const go = (href) => {
        onClose();
        router.visit(href);
    };

    if (!open) return null;

    return (
        <div className="fixed inset-0 z-[70] flex items-start justify-center px-4 pt-[10vh] sm:pt-[12vh]" role="dialog" aria-modal="true" aria-label="Quick search">
            <div className="absolute inset-0 bg-body/40 backdrop-blur-[2px]" onClick={onClose} />
            <div className="relative w-full max-w-xl overflow-hidden rounded-2xl border border-black/[0.08] bg-white shadow-2xl">
                <div className="flex items-center gap-3 border-b border-black/[0.07] px-4">
                    <Search className="h-4 w-4 shrink-0 text-muted" />
                    <input
                        ref={inputRef}
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Search pages and actions..."
                        className="h-12 w-full bg-transparent text-sm text-body outline-none placeholder:text-muted"
                        aria-label="Search dashboard"
                    />
                    <kbd className="hidden rounded-md border border-black/[0.1] bg-black/[0.03] px-1.5 py-0.5 text-[10px] font-semibold text-muted sm:inline">Esc</kbd>
                </div>
                <ul className="max-h-[360px] overflow-y-auto p-2">
                    {items.map((item) => {
                        const Icon = iconComponent(item.icon);
                        return (
                            <li key={`${item.kind}-${item.href}-${item.name}`}>
                                <button
                                    type="button"
                                    onClick={() => go(item.href)}
                                    className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm text-body hover:bg-black/[0.04]"
                                >
                                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-black/[0.04] text-muted">
                                        <Icon className="h-4 w-4" />
                                    </span>
                                    <span className="min-w-0 flex-1">
                                        <span className="block truncate font-medium">{item.name}</span>
                                        <span className="block truncate text-[11px] text-muted">{item.section}</span>
                                    </span>
                                    <span className="text-[10px] font-semibold uppercase tracking-wider text-muted">{item.kind}</span>
                                </button>
                            </li>
                        );
                    })}
                    {items.length === 0 && <li className="px-3 py-8 text-center text-sm text-muted">No results for “{query}”.</li>}
                </ul>
                <div className="border-t border-black/[0.06] px-4 py-2 text-[11px] text-muted">
                    Tip: press <span className="font-semibold">Ctrl</span> + <span className="font-semibold">K</span> to open search.
                </div>
            </div>
        </div>
    );
}

export default function DashboardLayout({ children, navigation: customNavigation, title }) {
    const { auth, notifications, flash } = usePage().props;
    const user = auth?.user;
    const url = usePage().url;
    const pathname = useMemo(() => (url.split('#')[0].split('?')[0] || '/'), [url]);
    const { show } = useToast();
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [bellOpen, setBellOpen] = useState(false);
    const [userOpen, setUserOpen] = useState(false);
    const [paletteOpen, setPaletteOpen] = useState(false);
    const [collapsed, setCollapsed] = usePersisted('dashboard-sidebar-collapsed', false);
    const [theme, setTheme] = usePersisted('dashboard-theme', 'light');

    const groups = useMemo(() => {
        if (customNavigation?.length) {
            return [{ section: 'Navigation', items: customNavigation.map((item) => ({ ...item, icon: iconComponent(item.icon) })) }];
        }
        return navFor(user);
    }, [customNavigation, user]);

    const navItems = useMemo(() => flatItems(groups), [groups]);
    const activeItem = navItems.find((item) => isActive(item, pathname));
    const unread = notifications?.unread || 0;
    const isDark = theme === 'dark';

    useEffect(() => {
        if (flash?.success) show(flash.issued_code ? `${flash.success} ${flash.issued_code}` : flash.success, 'success');
        if (flash?.error) show(flash.error, 'error');
    }, [flash?.success, flash?.error, flash?.issued_code]);

    useEffect(() => {
        setSidebarOpen(false);
        setBellOpen(false);
        setUserOpen(false);
    }, [url]);

    useEffect(() => {
        const onKey = (e) => {
            if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
                e.preventDefault();
                setPaletteOpen((v) => !v);
            }
        };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, []);

    const shellVars = isDark
        ? {
            '--dash-bg': '#171714',
            '--dash-surface': '#1f1f1b',
            '--dash-surface-2': '#252521',
            '--dash-border': 'rgba(255,255,255,0.08)',
            '--dash-text': '#f5f4ef',
            '--dash-muted': '#a8a7a1',
            '--dash-hover': 'rgba(255,255,255,0.05)',
        }
        : {
            '--dash-bg': '#f4f4f0',
            '--dash-surface': '#ffffff',
            '--dash-surface-2': '#fbfbf8',
            '--dash-border': 'rgba(0,0,0,0.07)',
            '--dash-text': '#23231e',
            '--dash-muted': '#6f6e69',
            '--dash-hover': 'rgba(0,0,0,0.035)',
        };

    return (
        <div className={`min-h-screen overflow-x-hidden ${isDark ? 'dark' : ''}`} style={{ backgroundColor: 'var(--dash-bg)', ...shellVars }}>
            <a href="#dashboard-main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-lg focus:bg-body focus:px-3 focus:py-2 focus:text-sm focus:text-white">
                Skip to content
            </a>

            <aside
                className={`fixed inset-y-0 left-0 z-30 hidden border-r border-[var(--dash-border)] bg-[var(--dash-surface)] transition-[width] duration-200 lg:flex lg:flex-col ${collapsed ? 'lg:w-[84px]' : 'lg:w-[260px]'}`}
            >
                <SidebarContent
                    user={user}
                    groups={groups}
                    pathname={pathname}
                    collapsed={collapsed}
                    onToggleCollapse={() => setCollapsed((v) => !v)}
                    unread={unread}
                />
            </aside>

            {sidebarOpen && (
                <div className="fixed inset-0 z-50 lg:hidden">
                    <div className="absolute inset-0 bg-body/40 backdrop-blur-[2px]" onClick={() => setSidebarOpen(false)} />
                    <aside className="absolute inset-y-0 left-0 w-[290px] max-w-[86vw] bg-[var(--dash-surface)] shadow-2xl">
                        <button
                            type="button"
                            onClick={() => setSidebarOpen(false)}
                            className="absolute right-3 top-3 z-10 flex h-8 w-8 items-center justify-center rounded-lg text-[var(--dash-muted)] hover:bg-[var(--dash-hover)]"
                            aria-label="Close menu"
                        >
                            <X className="h-4 w-4" />
                        </button>
                        <SidebarContent
                            user={user}
                            groups={groups}
                            pathname={pathname}
                            collapsed={false}
                            onToggleCollapse={() => {}}
                            unread={unread}
                            onNavigate={() => setSidebarOpen(false)}
                        />
                    </aside>
                </div>
            )}

            <div className={`${collapsed ? 'lg:pl-[84px]' : 'lg:pl-[260px]'} transition-[padding] duration-200`}>
                <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-[var(--dash-border)] bg-[color:var(--dash-bg)]/90 px-4 backdrop-blur-xl sm:px-6 lg:px-8">
                    <button
                        type="button"
                        onClick={() => setSidebarOpen(true)}
                        className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--dash-border)] bg-[var(--dash-surface)] text-[var(--dash-text)] lg:hidden"
                        aria-label="Open menu"
                    >
                        <Menu className="h-5 w-5" />
                    </button>

                    <div className="min-w-0 flex-1">
                        <p className="truncate font-display text-sm font-semibold text-[var(--dash-text)]">
                            {title || activeItem?.name || 'Dashboard'}
                        </p>
                        <p className="hidden text-[11px] text-[var(--dash-muted)] sm:block">
                            {user?.is_admin ? 'Administration workspace' : user?.role === 'instructor' ? 'Teaching workspace' : 'Learning workspace'}
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={() => setPaletteOpen(true)}
                        className="hidden h-10 items-center gap-2 rounded-xl border border-[var(--dash-border)] bg-[var(--dash-surface)] px-3 text-sm text-[var(--dash-muted)] hover:text-[var(--dash-text)] md:flex"
                        aria-label="Open search (Ctrl+K)"
                    >
                        <Search className="h-4 w-4" />
                        <span>Search...</span>
                        <span className="ml-2 inline-flex items-center gap-0.5 rounded-md border border-[var(--dash-border)] px-1.5 py-0.5 text-[10px] font-semibold">
                            <Command className="h-2.5 w-2.5" />K
                        </span>
                    </button>

                    <button
                        type="button"
                        onClick={() => setPaletteOpen(true)}
                        className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--dash-border)] bg-[var(--dash-surface)] text-[var(--dash-muted)] hover:text-[var(--dash-text)] md:hidden"
                        aria-label="Open search"
                    >
                        <Search className="h-[18px] w-[18px]" />
                    </button>

                    <button
                        type="button"
                        onClick={() => setTheme(isDark ? 'light' : 'dark')}
                        className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--dash-border)] bg-[var(--dash-surface)] text-[var(--dash-muted)] hover:text-[var(--dash-text)]"
                        aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
                        title={isDark ? 'Light mode' : 'Dark mode'}
                    >
                        {isDark ? <Sun className="h-[18px] w-[18px]" /> : <Moon className="h-[18px] w-[18px]" />}
                    </button>

                    <div className="relative">
                        <button
                            type="button"
                            onClick={() => { setBellOpen((v) => !v); setUserOpen(false); }}
                            className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--dash-border)] bg-[var(--dash-surface)] text-[var(--dash-muted)] transition-colors hover:text-[var(--dash-text)]"
                            aria-label={`Notifications${unread ? `, ${unread} unread` : ''}`}
                            aria-haspopup="menu"
                            aria-expanded={bellOpen}
                        >
                            <Bell className="h-[18px] w-[18px]" />
                            {unread > 0 && (
                                <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-danger px-1 text-[10px] font-bold text-white">
                                    {unread > 9 ? '9+' : unread}
                                </span>
                            )}
                        </button>

                        {bellOpen && (
                            <>
                                <div className="fixed inset-0 z-40" onClick={() => setBellOpen(false)} />
                                <div className="absolute right-0 z-50 mt-2 w-[min(360px,calc(100vw-2rem))] overflow-hidden rounded-2xl border border-[var(--dash-border)] bg-[var(--dash-surface)] shadow-xl">
                                    <div className="flex items-center justify-between border-b border-[var(--dash-border)] px-4 py-3">
                                        <p className="text-sm font-semibold text-[var(--dash-text)]">Notifications</p>
                                        {unread > 0 && (
                                            <button
                                                type="button"
                                                onClick={() => router.post('/notifications/read-all', {}, { preserveScroll: true, onSuccess: () => setBellOpen(false) })}
                                                className="text-[11px] font-semibold text-violet hover:underline"
                                            >
                                                Mark all read
                                            </button>
                                        )}
                                    </div>
                                    <div className="max-h-[360px] overflow-y-auto">
                                        {(notifications?.latest || []).length === 0 && (
                                            <p className="px-4 py-8 text-center text-sm text-[var(--dash-muted)]">You're all caught up.</p>
                                        )}
                                        {(notifications?.latest || []).map((n) => (
                                            <button
                                                key={n.id}
                                                type="button"
                                                onClick={() => {
                                                    router.patch(`/notifications/${n.id}/read`, {}, { preserveScroll: true });
                                                }}
                                                className={`flex w-full items-start gap-3 border-b border-[var(--dash-border)] px-4 py-3 text-left transition-colors last:border-0 hover:bg-[var(--dash-hover)] ${n.read ? '' : 'bg-violet/[0.04]'}`}
                                            >
                                                <span className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${n.read ? 'bg-black/15' : 'bg-violet'}`} />
                                                <span className="min-w-0">
                                                    <span className="block text-sm font-medium text-[var(--dash-text)]">{n.title}</span>
                                                    <span className="mt-0.5 block line-clamp-2 text-xs text-[var(--dash-muted)]">{n.message}</span>
                                                </span>
                                            </button>
                                        ))}
                                    </div>
                                    <Link href="/notifications" className="block border-t border-[var(--dash-border)] px-4 py-3 text-center text-xs font-semibold text-violet hover:bg-[var(--dash-hover)]">
                                        View all notifications
                                    </Link>
                                </div>
                            </>
                        )}
                    </div>

                    <div className="relative">
                        <button
                            type="button"
                            onClick={() => { setUserOpen((v) => !v); setBellOpen(false); }}
                            className="flex items-center gap-2 rounded-xl border border-[var(--dash-border)] bg-[var(--dash-surface)] py-1.5 pl-1.5 pr-2.5 transition-colors hover:border-black/20"
                            aria-label="Account menu"
                            aria-haspopup="menu"
                            aria-expanded={userOpen}
                        >
                            <Avatar name={user?.name || ''} src={user?.avatar} size="sm" />
                            <span className="hidden max-w-[120px] truncate text-xs font-semibold text-[var(--dash-text)] sm:block">
                                {user?.name?.split(' ')[0]}
                            </span>
                        </button>

                        {userOpen && (
                            <>
                                <div className="fixed inset-0 z-40" onClick={() => setUserOpen(false)} />
                                <div className="absolute right-0 z-50 mt-2 w-56 overflow-hidden rounded-2xl border border-[var(--dash-border)] bg-[var(--dash-surface)] py-1.5 shadow-xl">
                                    <div className="border-b border-[var(--dash-border)] px-4 py-2.5">
                                        <p className="truncate text-sm font-semibold text-[var(--dash-text)]">{user?.name}</p>
                                        <p className="truncate text-xs text-[var(--dash-muted)]">{user?.email}</p>
                                    </div>
                                    <Link href="/profile" className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-[var(--dash-muted)] hover:bg-[var(--dash-hover)] hover:text-[var(--dash-text)]">
                                        <Settings className="h-4 w-4" /> Account settings
                                    </Link>
                                    <button type="button" onClick={() => router.post('/logout')} className="flex w-full items-center gap-2.5 px-4 py-2.5 text-sm text-[var(--dash-muted)] hover:bg-rose-50 hover:text-danger">
                                        <LogOut className="h-4 w-4" /> Log out
                                    </button>
                                </div>
                            </>
                        )}
                    </div>
                </header>

                <main id="dashboard-main" className="px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
                    <div className="mx-auto max-w-[1400px]">{children}</div>
                </main>
            </div>

            <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} groups={groups} user={user} />
            <ToastContainer />
        </div>
    );
}
