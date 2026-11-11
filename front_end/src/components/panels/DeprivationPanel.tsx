import { useState } from 'react';

import CollapsiblePanel from './CollapsiblePanel';
import MeasureToggle, { type Measure } from './MeasureToggle';
import { CardNote, CardSection } from '../Card/Card';
import { DivergingAxis, DivergingBar, domain_for } from '../charts/DivergingTrack';
import { crime_type_name } from '../../i18n/strings';
import { useI18n } from '../../i18n/useI18n';
import { cx } from '../../lib/cx';
import type { CorrelationResult, CrimeDeprivationCorrelation, DeprivationDecile } from '../../types';

// label | diverging bar | value
const row_grid = 'grid grid-cols-[1fr_110px_40px] items-center gap-2';

interface DeprivationPanelProps {
    month: string;
    result: CorrelationResult['deprivation'];
    byCrimeType: CrimeDeprivationCorrelation;
    open: boolean;
    onToggle: () => void;
}

/**
 * Crime against household deprivation (Census 2021): crimes per 1,000 residents in each
 * tenth of neighbourhoods for the selected month, then each crime type's Spearman ρ over every month.
 */
export default function DeprivationPanel({ month, result, byCrimeType, open, onToggle }: DeprivationPanelProps) {
    const { t, f } = useI18n();
    const [measure, set_measure] = useState<Measure>('rate');

    const rows = byCrimeType.crime_lookup
        .map((crime_type, crime_id) => ({ crime_type, rho: byCrimeType[measure][crime_id] }))
        .sort((a, b) => b.rho - a.rho);
    const domain = domain_for(rows.map(({ rho }) => rho));

    return (
        <CollapsiblePanel
            title={t.deprivation.title}
            subtitle={t.deprivation.subtitle(month, f.rho(result.rho))}
            open={open}
            onToggle={onToggle}
        >
            <DecileChart deciles={result.deciles} />

            <CardNote>{t.deprivation.deciles_note}</CardNote>

            <CardSection
                title={t.deprivation.by_type(f.month(byCrimeType.first_month, 'short_year'), f.month(byCrimeType.last_month, 'short_year'))}
            >
                <MeasureToggle measure={measure} onChange={set_measure} />
                <CardNote className="mb-2.5">{t.deprivation[measure]}</CardNote>

                <ol className="m-0 list-none p-0">
                    {rows.map(({ crime_type, rho }) => (
                        <li
                            key={crime_type}
                            className={cx(row_grid, 'cursor-default py-[3px] hover:bg-track')}
                            title={t.deprivation.row_title(crime_type_name(t, crime_type), f.rho(rho))}
                        >
                            <span className="truncate">{crime_type_name(t, crime_type)}</span>
                            <DivergingBar value={rho} domain={domain} />
                            <span className="text-right font-mono text-xs text-ink-2 tabular-nums">{f.rho(rho)}</span>
                        </li>
                    ))}
                </ol>
                <div className={cx(row_grid, 'mt-1')}>
                    <DivergingAxis domain={domain} className="col-start-2" />
                </div>
            </CardSection>

            <CardNote>{t.deprivation.note}</CardNote>
        </CollapsiblePanel>
    );
}

/**
 * Column chart: crimes per 1,000 residents in each deprivation decile.
 * The readout above it names the hovered column, and shows the most deprived one otherwise.
 */
function DecileChart({ deciles }: { deciles: DeprivationDecile[] }) {
    const { t, f } = useI18n();
    const [hovered, set_hovered] = useState<number | null>(null);
    const format_rate = (rate: number) => f.decimal(rate, rate < 100 ? 1 : 0);

    const highest = Math.max(...deciles.map(({ rate }) => rate));
    const shown = deciles[hovered ?? deciles.length - 1];
    const ratio = deciles[deciles.length - 1].rate / deciles[0].rate;

    return (
        <figure className="m-0">
            <figcaption className="mb-2 flex items-baseline justify-between gap-2">
                <span className="text-xs text-ink-2">
                    {hovered === null ? t.deprivation.most_deprived : t.deprivation.tenth(shown.decile)}
                    <span className="text-ink-3">{t.deprivation.score_range(f.decimal(shown.min_score, 2), f.decimal(shown.max_score, 2))}</span>
                </span>
                <span className="font-mono text-xs whitespace-nowrap">
                    <strong className="text-sm">{format_rate(shown.rate)}</strong>
                    <span className="text-ink-3">{t.deprivation.per_1000}</span>
                </span>
            </figcaption>

            <ol
                className="m-0 flex h-28 list-none items-end gap-0.5 border-b border-ink p-0"
                aria-label={t.deprivation.chart_label}
                onMouseLeave={() => set_hovered(null)}
            >
                {deciles.map(({ decile, rate }, i) => (
                    <li
                        key={decile}
                        className="flex h-full flex-1 cursor-default items-end"
                        onMouseEnter={() => set_hovered(i)}
                    >
                        <span className="sr-only">{t.deprivation.bar_label(decile, format_rate(rate))}</span>
                        <span
                            className={cx('block w-full bg-crime transition-opacity', hovered !== null && hovered !== i && 'opacity-40')}
                            style={{ height: `${rate / highest * 100}%` }}
                        />
                    </li>
                ))}
            </ol>

            <div className="mt-1 flex justify-between font-mono text-[11px] text-ink-3">
                <span>{t.deprivation.least}</span>
                <span>{t.deprivation.most}</span>
            </div>

            <p className="mt-2 mb-0 text-xs">{t.deprivation.ratio(f.decimal(ratio, 1))}</p>
        </figure>
    );
}
