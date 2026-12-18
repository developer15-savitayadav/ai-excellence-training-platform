export default function Panel({ title, description, action, className = '', bodyClassName = '', children }) {
    return (
        <section className={`rounded-2xl border border-[var(--dash-border,rgba(0,0,0,0.07))] bg-[var(--dash-surface,#fff)] ${className}`}>
            {(title || action) && (
                <header className="flex flex-wrap items-start justify-between gap-3 border-b border-[var(--dash-border,rgba(0,0,0,0.06))] px-5 py-4">
                    <div>
                        {title && <h2 className="font-display text-sm font-semibold text-[var(--dash-text,#23231e)]">{title}</h2>}
                        {description && <p className="mt-0.5 text-xs text-[var(--dash-muted,#6f6e69)]">{description}</p>}
                    </div>
                    {action}
                </header>
            )}
            <div className={`p-5 ${bodyClassName}`}>{children}</div>
        </section>
    );
}
