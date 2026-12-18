export function Skeleton({ className = '' }) {
    return <div className={`animate-pulse rounded-lg bg-black/[0.06] ${className}`} aria-hidden="true" />;
}

export function SkeletonCard() {
    return (
        <div className="rounded-2xl border border-[var(--dash-border,rgba(0,0,0,0.07))] bg-[var(--dash-surface,#fff)] p-5">
            <Skeleton className="h-3 w-24" />
            <Skeleton className="mt-3 h-8 w-32" />
            <Skeleton className="mt-3 h-3 w-40" />
        </div>
    );
}

export function SkeletonTable({ rows = 5 }) {
    return (
        <div className="overflow-hidden rounded-2xl border border-[var(--dash-border,rgba(0,0,0,0.07))] bg-[var(--dash-surface,#fff)]">
            <div className="border-b border-[var(--dash-border,rgba(0,0,0,0.06))] px-4 py-3">
                <Skeleton className="h-3 w-full max-w-md" />
            </div>
            <div className="divide-y divide-[var(--dash-border,rgba(0,0,0,0.05))]">
                {Array.from({ length: rows }).map((_, i) => (
                    <div key={i} className="flex items-center gap-4 px-4 py-4">
                        <Skeleton className="h-9 w-9 rounded-xl" />
                        <div className="flex-1 space-y-2">
                            <Skeleton className="h-3 w-40" />
                            <Skeleton className="h-3 w-24" />
                        </div>
                        <Skeleton className="h-6 w-16 rounded-full" />
                    </div>
                ))}
            </div>
        </div>
    );
}
