import { useState } from 'react';

import CollapsiblePanel from './CollapsiblePanel';
import MeasureToggle, { type Measure } from './MeasureToggle';
import { CardNote } from '../Card/Card';
import { crime_type_name } from '../../i18n/strings';
import { useI18n } from '../../i18n/useI18n';
import type { CrimeGroupCorrelation, GroupCorrelation } from '../../types';

// A runner-up this close to the top group is treated as a tie
const tie_margin = 0.02;

// Below this the "top" group is barely associated at all
const weak_rho = 0.1;

interface CrimeTypeRanking {
    crime_type: string;
    /** Groups from most to least associated */
    ranking: GroupCorrelation[];
}

/**
 * For each crime type, its groups ranked from most to least associated.
 */
function rank_groups(result: CrimeGroupCorrelation, measure: Measure): CrimeTypeRanking[] {
    return result.crime_lookup.map((crime_type, crime_id) => ({
        crime_type,
        ranking: result.groups
            .map((group, i) => ({ group, rho: result[measure][crime_id][i] }))
            .sort((a, b) => b.rho - a.rho),
    }));
}

interface CrimeGroupPanelProps {
    result: CrimeGroupCorrelation;
    open: boolean;
    onToggle: () => void;
}

/**
 * For each crime type, the ethnic group whose share of residents is most associated
 * with it across every neighbourhood and every month (precomputed by data_processing).
 */
export default function CrimeGroupPanel({ result, open, onToggle }: CrimeGroupPanelProps) {
    const { t, f } = useI18n();
    const [measure, set_measure] = useState<Measure>('mix');

    const rows = rank_groups(result, measure).sort((a, b) => b.ranking[0].rho - a.ranking[0].rho);
    const largest = Math.max(...rows.map(({ ranking }) => ranking[0].rho));
    const domain = Math.max(0.1, Math.ceil(largest * 10) / 10);

    return (
        <CollapsiblePanel
            title={t.crime_group.title}
            subtitle={
                `${f.month(result.first_month, 'short_year')} – ${f.month(result.last_month, 'short_year')} · ` +
                t.panels.rho_across(f.number(result.areas))
            }
            open={open}
            onToggle={onToggle}
        >
            <MeasureToggle measure={measure} onChange={set_measure} />
            <CardNote className="mb-2.5">{t.crime_group[measure]}</CardNote>

            <ol className="m-0 list-none p-0">
                {rows.map(row => <AssociationRow key={row.crime_type} {...row} domain={domain} />)}
            </ol>

            <CardNote>{t.crime_group.note} {t.panels.not_individuals}</CardNote>
        </CollapsiblePanel>
    );
}

function Tag({ children }: { children: string }) {
    return <span className="ml-1.5 border-2 border-brand-edge bg-brand px-[5px] text-[11px] font-bold text-brand-ink uppercase">{children}</span>;
}

function AssociationRow({ crime_type, ranking, domain }: CrimeTypeRanking & { domain: number }) {
    const { t, f } = useI18n();
    const [top, second, third] = ranking;
    const name = crime_type_name(t, crime_type);
    const width = Math.max(0, top.rho) / domain * 100;

    const full_ranking = ranking.map(({ group, rho }) => `${t.groups[group]} ${f.rho(rho)}`).join('\n');

    return (
        <li className="cursor-default border-t border-line py-1.5" title={`${name}\n\n${full_ranking}`}>
            <div className="flex justify-between gap-2">
                <span className="font-medium">{name}</span>
                <span className="font-mono text-xs text-ink-2 tabular-nums">{f.rho(top.rho)}</span>
            </div>

            <span className="my-1 block h-2 bg-track">
                <span className="block h-full bg-pos" style={{ width: `${width}%` }} />
            </span>

            <p className="m-0 text-xs">
                <strong>{t.groups[top.group]}</strong>
                {top.rho - second.rho < tie_margin && <Tag>{t.crime_group.tie}</Tag>}
                {top.rho < weak_rho && <Tag>{t.crime_group.weak}</Tag>}
                <span className="text-ink-3">
                    {' '}· {t.groups[second.group]} {f.rho(second.rho)}
                    {' '}· {t.groups[third.group]} {f.rho(third.rho)}
                </span>
            </p>
        </li>
    );
}
