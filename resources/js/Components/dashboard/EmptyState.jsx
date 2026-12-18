import { Inbox } from 'lucide-react';

export default function EmptyState({ icon: Icon = Inbox, title = 'Nothing here yet', description = 'When there is something to show, it will appear here.', action = null }) {
    return (
        <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-[var(--dash-border,rgba(0,0,0,0.12))] bg-[var(--dash-surface,#fff)] px-6 py-14 text-center">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-violet/[0.07] text-violet">
                <Icon className="h-6 w-6" />
            </span>
            <div>
                <p className="font-display font-semibold text-[var(--dash-text,#23231e)]">{title}</p>
                <p className="mt-1 max-w-sm text-sm text-[var(--dash-muted,#6f6e69)]">{description}</p>
            </div>
            {action}
        </div>
    );
}
