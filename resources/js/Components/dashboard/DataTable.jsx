import { ChevronDown, ChevronUp, Inbox } from 'lucide-react';

export default function DataTable({
    columns = [],
    rows = [],
    rowKey = 'id',
    sort,
    direction = 'desc',
    onSort,
    selectable = false,
    selectedKeys = [],
    onToggleRow,
    onToggleAll,
    emptyTitle = 'Nothing here yet',
    emptyText = 'Records will appear here once they are created.',
    emptyAction = null,
    footer = null,
}) {
    const getKey = (row, index) => (typeof rowKey === 'function' ? rowKey(row) : row[rowKey] ?? index);
    const allSelected = rows.length > 0 && rows.every((r, i) => selectedKeys.includes(getKey(r, i)));

    return (
        <div className="overflow-hidden rounded-2xl border border-[var(--dash-border,rgba(0,0,0,0.07))] bg-[var(--dash-surface,#fff)]">
            <div className="overflow-x-auto">
                <table className="w-full min-w-[640px] text-left text-sm">
                    <thead>
                        <tr className="border-b border-[var(--dash-border,rgba(0,0,0,0.07))] bg-[var(--dash-hover,rgba(0,0,0,0.02))]">
                            {selectable && (
                                <th className="w-10 px-4 py-3">
                                    <input
                                        type="checkbox"
                                        checked={allSelected}
                                        onChange={(e) => onToggleAll?.(e.target.checked)}
                                        aria-label="Select all rows"
                                        className="h-4 w-4 rounded border-black/20 text-violet focus:ring-violet/30"
                                    />
                                </th>
                            )}
                            {columns.map((col) => {
                                const active = sort === col.key;
                                return (
                                    <th
                                        key={col.key}
                                        scope="col"
                                        className={`whitespace-nowrap px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--dash-muted,#6f6e69)] ${col.className || ''}`}
                                    >
                                        {col.sortable && onSort ? (
                                            <button
                                                type="button"
                                                onClick={() => onSort(col.key)}
                                                className={`inline-flex items-center gap-1 transition-colors hover:text-[var(--dash-text,#23231e)] ${active ? 'text-[var(--dash-text,#23231e)]' : ''}`}
                                            >
                                                {col.label}
                                                {active ? (
                                                    direction === 'asc' ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />
                                                ) : (
                                                    <ChevronDown className="h-3.5 w-3.5 opacity-30" />
                                                )}
                                            </button>
                                        ) : (
                                            col.label
                                        )}
                                    </th>
                                );
                            })}
                        </tr>
                    </thead>
                    <tbody>
                        {rows.map((row, index) => {
                            const key = getKey(row, index);
                            const checked = selectedKeys.includes(key);
                            return (
                                <tr
                                    key={key}
                                    className={`border-b border-[var(--dash-border,rgba(0,0,0,0.05))] transition-colors last:border-0 hover:bg-[var(--dash-hover,rgba(0,0,0,0.015))] ${checked ? 'bg-violet/[0.03]' : ''}`}
                                >
                                    {selectable && (
                                        <td className="w-10 px-4 py-3.5">
                                            <input
                                                type="checkbox"
                                                checked={checked}
                                                onChange={() => onToggleRow?.(key)}
                                                aria-label={`Select row ${key}`}
                                                className="h-4 w-4 rounded border-black/20 text-violet focus:ring-violet/30"
                                            />
                                        </td>
                                    )}
                                    {columns.map((col) => (
                                        <td key={col.key} className={`px-4 py-3.5 align-middle text-[var(--dash-text,#23231e)] ${col.cellClassName || ''}`}>
                                            {col.render ? col.render(row) : row[col.key]}
                                        </td>
                                    ))}
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>

            {rows.length === 0 && (
                <div className="flex flex-col items-center justify-center gap-3 px-6 py-14 text-center">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--dash-hover,rgba(0,0,0,0.04))] text-[var(--dash-muted,#6f6e69)]">
                        <Inbox className="h-6 w-6" />
                    </span>
                    <div>
                        <p className="font-display font-semibold text-[var(--dash-text,#23231e)]">{emptyTitle}</p>
                        <p className="mt-1 text-sm text-[var(--dash-muted,#6f6e69)]">{emptyText}</p>
                    </div>
                    {emptyAction}
                </div>
            )}

            {footer && <div className="border-t border-[var(--dash-border,rgba(0,0,0,0.06))] px-4 py-3">{footer}</div>}
        </div>
    );
}
