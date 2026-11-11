import CollapsiblePanel from './CollapsiblePanel';
import { CardNote } from '../Card/Card';
import { DivergingAxis, DivergingBar, domain_for } from '../charts/DivergingTrack';
import { useI18n } from '../../i18n/useI18n';
import { cx } from '../../lib/cx';
import type { CorrelationResult, GroupCorrelation } from '../../types';

// label | diverging bar | value
const row_grid = 'grid grid-cols-[1fr_110px_40px] items-center gap-2';

interface CorrelationPanelProps {
    month: string;
    result: CorrelationResult;
    open: boolean;
    onToggle: () => void;
}

/**
 * Country-wide Spearman correlation between each group's share of a neighbourhood's
 * residents and the crimes recorded there per 1,000 residents, for the selected month.
 */
export default function CorrelationPanel({ month, result, open, onToggle }: CorrelationPanelProps) {
    const { t, f } = useI18n();
    const groups = [...result.groups].sort((a, b) => (b.rho || 0) - (a.rho || 0));
    const domain = domain_for(groups.map(({ rho }) => rho));

    return (
        <CollapsiblePanel
            title={t.correlation.title}
            subtitle={`${month} · ${t.panels.rho_across(f.number(result.areas))}`}
            open={open}
            onToggle={onToggle}
        >
            <ol className="m-0 list-none p-0">
                {groups.map(group => <CorrelationRow key={group.group} {...group} domain={domain} />)}
            </ol>

            <div className={cx(row_grid, 'mt-1')}>
                <DivergingAxis domain={domain} className="col-start-2" />
            </div>

            <CardNote>{t.correlation.note} {t.panels.not_individuals}</CardNote>
        </CollapsiblePanel>
    );
}

function CorrelationRow({ group, rho, domain }: GroupCorrelation & { domain: number }) {
    const { t, f } = useI18n();
    const label = t.groups[group];

    return (
        <li
            className={cx(row_grid, 'cursor-default py-[3px] hover:bg-track')}
            title={t.correlation.row_title(label, rho >= 0, f.rho(rho))}
        >
            <span className="truncate">{label}</span>

            <DivergingBar value={rho} domain={domain} />

            <span className="text-right font-mono text-xs text-ink-2 tabular-nums">{f.rho(rho)}</span>
        </li>
    );
}
