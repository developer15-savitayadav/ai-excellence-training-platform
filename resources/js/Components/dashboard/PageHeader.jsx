export default function PageHeader({ eyebrow, title, description, actions, breadcrumbs }) {
    return (
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="min-w-0">
                {breadcrumbs && breadcrumbs.length > 0 && (
                    <nav aria-label="Breadcrumb" className="mb-2">
                        <ol className="flex flex-wrap items-center gap-1.5 text-[11px] text-[var(--dash-muted,#6f6e69)]">
                            {breadcrumbs.map((crumb, i) => (
                                <li key={`${crumb.label}-${i}`} className="inline-flex items-center gap-1.5">
                                    {i > 0 && <span aria-hidden="true">/</span>}
                                    {crumb.href ? (
                                        <a href={crumb.href} className="hover:text-violet hover:underline">{crumb.label}</a>
                                    ) : (
                                        <span className="font-medium text-[var(--dash-text,#23231e)]">{crumb.label}</span>
                                    )}
                                </li>
                            ))}
                        </ol>
                    </nav>
                )}
                {eyebrow && (
                    <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-violet">{eyebrow}</p>
                )}
                <h1 className="font-display text-2xl font-bold tracking-tight text-[var(--dash-text,#23231e)] sm:text-[1.75rem]">{title}</h1>
                {description && <p className="mt-1.5 max-w-2xl text-sm text-[var(--dash-muted,#6f6e69)]">{description}</p>}
            </div>
            {actions && <div className="flex flex-wrap items-center gap-2.5">{actions}</div>}
        </div>
    );
}
