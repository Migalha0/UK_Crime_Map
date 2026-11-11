import CollapsiblePanel from './CollapsiblePanel';
import { CardNote } from '../Card/Card';
import { DivergingAxis, DivergingTrack, domain_for, position_on_track } from '../charts/DivergingTrack';
import { useI18n } from '../../i18n/useI18n';
import { cx } from '../../lib/cx';
import type { CorrelationResult, GroupMonthCorrelation } from '../../types';

// label | dumbbell | adjusted value
const row_grid = 'grid grid-cols-[1fr_110px_40px] items-center gap-2';

// Square markers, matching the blocky style: hollow = before, filled = after
const marker = 'absolute top-1/2 size-2.5 -translate-x-1/2 -translate-y-1/2 border-2 border-ink';

interface AdjustedPanelProps {
    month: string;
    result: CorrelationResult;
    open: boolean;
    onToggle: () => void;
}

/**
 * Crime, ethnic makeup and deprivation together: each group's Spearman ρ with crime
 * per 1,000 residents before and after taking deprivation out (partial Spearman correlation).
 */
export default function AdjustedPanel({ month, result, open, onToggle }: AdjustedPanelProps) {
    const { t, f } = useI18n();
    const groups = [...result.groups].sort((a, b) => (b.adjusted_rho || 0) - (a.adjusted_rho || 0));
    const domain = domain_for(groups.flatMap(({ rho, adjusted_rho }) => [rho, adjusted_rho]));

    const shrunk = groups.filter(({ rho, adjusted_rho }) => Math.abs(adjusted_rho) < Math.abs(rho)).length;

    return (
        <CollapsiblePanel
            title={t.adjusted.title}
            subtitle={t.adjusted.subtitle(month, f.number(result.areas))}
            open={open}
            onToggle={onToggle}
        >
            <p className="mt-0 mb-2.5 text-xs text-ink-2">
                {t.adjusted.intro(f.rho(result.deprivation.rho))}
            </p>

            <div className="mb-2 flex gap-4 text-[11px] text-ink-2" aria-hidden>
                <span className="flex items-center gap-1.5">
                    <span className="size-2.5 border-2 border-ink bg-surface" /> {t.adjusted.before}
                </span>
                <span className="flex items-center gap-1.5">
                    <span className="size-2.5 border-2 border-ink bg-ink" /> {t.adjusted.after}
                </span>
            </div>

            <ol className="m-0 list-none p-0">
                {groups.map(group => <DumbbellRow key={group.group} {...group} domain={domain} />)}
            </ol>
            <div className={cx(row_grid, 'mt-1')}>
                <DivergingAxis domain={domain} className="col-start-2" />
            </div>

            <p className="mt-2.5 mb-0 text-xs">{t.adjusted.summary(shrunk, groups.length)}</p>

            <CardNote>{t.adjusted.note}</CardNote>
        </CollapsiblePanel>
    );
}

function DumbbellRow({ group, rho, adjusted_rho, rho_with_deprivation, domain }: GroupMonthCorrelation & { domain: number }) {
    const { t, f } = useI18n();
    const before = position_on_track(rho, domain);
    const after = position_on_track(adjusted_rho, domain);

    return (
        <li
            className={cx(row_grid, 'cursor-default py-[3px] hover:bg-track')}
            title={t.adjusted.row_title(t.groups[group], f.rho(rho), f.rho(adjusted_rho), f.rho(rho_with_deprivation))}
        >
            <span className="truncate">
                {t.groups[group]}
                <span className="sr-only">{t.adjusted.row_label(f.rho(rho))}</span>
            </span>

            <DivergingTrack>
                <span
                    className="absolute top-1/2 h-0.5 -translate-y-1/2 bg-ink-3"
                    style={{ left: `${Math.min(before, after)}%`, width: `${Math.abs(after - before)}%` }}
                />
                <span className={cx(marker, 'bg-surface')} style={{ left: `${before}%` }} />
                <span className={cx(marker, 'bg-ink')} style={{ left: `${after}%` }} />
            </DivergingTrack>

            <span className="text-right font-mono text-xs text-ink-2 tabular-nums">{f.rho(adjusted_rho)}</span>
        </li>
    );
}
