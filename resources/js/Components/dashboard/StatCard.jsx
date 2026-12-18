import {
    Activity,
    Award,
    BookOpen,
    CheckCircle2,
    Clock3,
    GraduationCap,
    Layers,
    MessageSquare,
    Minus,
    Sparkles,
    Target,
    TrendingDown,
    TrendingUp,
    UserX,
    Users,
} from 'lucide-react';
import AnimatedNumber from './AnimatedNumber';
import { Sparkline } from './Charts';

export const statIcons = {
    users: Users,
    book: BookOpen,
    graduation: GraduationCap,
    award: Award,
    activity: Activity,
    userX: UserX,
    layers: Layers,
    target: Target,
    message: MessageSquare,
    clock: Clock3,
    check: CheckCircle2,
    trending: TrendingUp,
    sparkles: Sparkles,
};

const accents = {
    violet: { wrap: 'bg-violet/[0.08] text-violet', glow: 'from-violet/[0.10]', bar: 'bg-violet', stroke: '#982cdc' },
    lime: { wrap: 'bg-lime/20 text-[#9a7420]', glow: 'from-lime/[0.18]', bar: 'bg-lime', stroke: '#c9a227' },
    sky: { wrap: 'bg-sky-100 text-sky-600', glow: 'from-sky-200/40', bar: 'bg-sky-500', stroke: '#0ea5e9' },
    emerald: { wrap: 'bg-emerald-100 text-emerald-600', glow: 'from-emerald-200/40', bar: 'bg-emerald-500', stroke: '#10b981' },
    rose: { wrap: 'bg-rose-100 text-rose-600', glow: 'from-rose-200/40', bar: 'bg-rose-500', stroke: '#f43f5e' },
    amber: { wrap: 'bg-amber-100 text-amber-600', glow: 'from-amber-200/40', bar: 'bg-amber-500', stroke: '#f59e0b' },
    gold: { wrap: 'bg-[#f7ecd2] text-[#a47a22]', glow: 'from-[#eec369]/30', bar: 'bg-[#eec369]', stroke: '#d4a017' },
};

function trendMeta(stat) {
    if (stat.trend == null) return null;
    const direction = stat.trendDirection || (Number(stat.trend) > 0 ? 'up' : 'flat');
    const pct = Math.abs(Number(stat.trend));
    if (direction === 'up') {
        return { Icon: TrendingUp, text: `+${pct}%`, className: 'text-emerald-600', pill: 'bg-emerald-50' };
    }
    if (direction === 'down') {
        return { Icon: TrendingDown, text: `-${pct}%`, className: 'text-rose-600', pill: 'bg-rose-50' };
    }
    return { Icon: Minus, text: '0%', className: 'text-muted', pill: 'bg-black/[0.04]' };
}

export default function StatCard({ stat, compact = false, className = '' }) {
    const Icon = statIcons[stat.icon] || TrendingUp;
    const accent = accents[stat.accent] || accents.violet;
    const trend = trendMeta(stat);
    const value = typeof stat.value === 'number' ? stat.value : Number(stat.value || 0);
    const decimals = stat.decimals ?? (String(stat.value).includes('.') ? 1 : 0);

    return (
        <div
            className={[
                'group relative overflow-hidden rounded-2xl border border-[var(--dash-border,rgba(0,0,0,0.07))] bg-[var(--dash-surface,#fff)]',
                'transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_40px_-26px_rgba(35,35,30,0.45)]',
                compact ? 'p-4' : 'p-5',
                className,
            ].join(' ')}
        >
            <div className={`pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-gradient-to-br to-transparent ${accent.glow}`} />

            <div className="relative flex items-start justify-between gap-4">
                <div className="min-w-0">
                    <p className="truncate text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--dash-muted,#6f6e69)]">
                        {stat.label}
                    </p>
                    <p className="mt-2 font-display text-[1.65rem] font-bold leading-none text-[var(--dash-text,#23231e)]">
                        {stat.prefix ? <span className="mr-0.5 text-base font-semibold text-[var(--dash-muted,#6f6e69)]">{stat.prefix}</span> : null}
                        <AnimatedNumber value={value} suffix={stat.suffix || ''} decimals={decimals} />
                    </p>
                    {stat.hint && <p className="mt-2 text-xs text-[var(--dash-muted,#6f6e69)]">{stat.hint}</p>}
                </div>

                <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${accent.wrap}`}>
                    <Icon className="h-5 w-5" strokeWidth={1.8} />
                </span>
            </div>

            <div className="relative mt-3 flex items-end justify-between gap-3">
                {trend ? (
                    <div className={`inline-flex items-center gap-1.5 rounded-full px-2 py-1 text-xs font-medium ${trend.className} ${trend.pill}`}>
                        <trend.Icon className="h-3.5 w-3.5" />
                        <span>{trend.text}</span>
                        {stat.trendLabel ? <span className="font-normal text-muted">{stat.trendLabel}</span> : null}
                    </div>
                ) : <span />}

                {Array.isArray(stat.sparkline) && stat.sparkline.length > 1 && (
                    <div className="w-24 shrink-0 opacity-80">
                        <Sparkline values={stat.sparkline} color={accent.stroke} />
                    </div>
                )}
            </div>
        </div>
    );
}
