import BarList, { type BarRow } from "./BarList";
import { CardEmpty, CardNotice, CardSection } from "../Card/Card";
import {
  get_lsoa_crimes,
  sum_crimes,
  get_top_crime,
} from "../../data/crime_stats";
import type { Group } from "../../data/demography_groups";
import {
  deprivation_score,
  type HouseholdDeprivation,
} from "../../data/deprivation";
import { crime_type_name } from "../../i18n/strings";
import { useI18n } from "../../i18n/useI18n";
import { CARD_TEXT } from "../../lib/styles";
import type {
  CrimeCounts,
  Demography,
  LsoaDemography,
  LsoaArea,
  MonthCrimeData,
} from "../../types";

interface AreaDetailsProps {
  feature: LsoaArea;
  /** Whether this area's police force published crime data for the month */
  hasData: boolean;
  demography: Demography;
  /** Households by number of deprivation dimensions (Census 2021) */
  deprivation?: HouseholdDeprivation;
  crimeData: MonthCrimeData;
  countryCrime: number;
}

/**
 * Demographic and crime information for one LSOA, shown in the area panel.
 * The panel itself provides the title and close button.
 */
export default function AreaDetails({
  feature,
  hasData,
  demography,
  deprivation,
  crimeData,
  countryCrime,
}: AreaDetailsProps) {
  const { t, f } = useI18n();
  const { lsoa } = feature;
  const no_data = !hasData;

  const lsoa_demography = demography[lsoa];
  const population = lsoa_demography?.total_population ?? 0;

  const crimes = get_lsoa_crimes(crimeData, lsoa);
  const localCrime = sum_crimes(crimes);
  const topCrime = get_top_crime(crimes, crimeData.crime_lookup);
  const per_thousand =
    population > 0 ? f.decimal((localCrime / population) * 1000, 1) : "–";

  return (
    <article className={CARD_TEXT}>
      <dl className="m-0 grid grid-cols-3 gap-2">
        <Stat label={t.area.residents} value={f.number(population)} />
        <Stat
          label={t.area.crimes}
          value={no_data ? "–" : f.number(localCrime)}
        />
        <Stat label={t.area.per_1000} value={no_data ? "–" : per_thousand} />
      </dl>

      {no_data ? (
        <CardNotice>{t.area.no_data}</CardNotice>
      ) : (
        <>
          {topCrime.count > 0 && (
            <p className="mt-2.5 mb-0 border-l-[3px] border-crime bg-highlight px-2.5 py-2 font-medium">
              <span className="block text-[11px] font-normal text-ink-2">
                {t.area.most_common}
              </span>
              {crime_type_name(t, topCrime.name)}
            </p>
          )}
          <CrimeSection crimes={crimes} crimeLookup={crimeData.crime_lookup} />
        </>
      )}

      {lsoa_demography && population > 0 && (
        <DemographySection
          lsoaDemography={lsoa_demography}
          population={population}
        />
      )}

      {deprivation && <DeprivationSection households={deprivation} />}

      {!no_data && (
        <footer className="mt-3.5 border-t border-line pt-2.5 text-xs text-ink-3">
          {t.area.share_of_country(f.number(localCrime), f.number(countryCrime))}
        </footer>
      )}
    </article>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="border border-line p-2">
      <dt className="text-[11px] text-ink-3">{label}</dt>
      <dd className="mt-0.5 text-base font-semibold tabular-nums">{value}</dd>
    </div>
  );
}

function CrimeSection({
  crimes,
  crimeLookup,
}: {
  crimes: CrimeCounts;
  crimeLookup: string[];
}) {
  const { t, f } = useI18n();
  const entries = Object.entries(crimes).sort(([, a], [, b]) => b - a);

  if (entries.length === 0) {
    return (
      <CardSection title={t.area.crimes_section}>
        <CardEmpty>{t.area.no_crimes}</CardEmpty>
      </CardSection>
    );
  }

  const top_count = entries[0][1];
  const rows: BarRow[] = entries.map(([crime_id, count]) => ({
    key: crime_id,
    label: crime_type_name(t, crimeLookup[Number(crime_id)]),
    fraction: count / top_count,
    value: f.number(count),
  }));

  return (
    <CardSection title={t.area.crimes_section}>
      <BarList rows={rows} variant="crime" />
    </CardSection>
  );
}

function DemographySection({
  lsoaDemography,
  population,
}: {
  lsoaDemography: LsoaDemography;
  population: number;
}) {
  const { t, f } = useI18n();
  const rows: BarRow[] = Object.entries(lsoaDemography)
    .filter(([group, count]) => group !== "total_population" && count > 0)
    .sort(([, a], [, b]) => b - a)
    .map(([group, count]) => ({
      key: group,
      label: t.groups[group as Group] ?? group,
      fraction: count / population,
      value: f.percent(count / population),
      title: t.area.residents_count(f.number(count)),
    }));

  return (
    <CardSection title={t.area.by_group}>
      <BarList rows={rows} variant="people" />
    </CardSection>
  );
}

function DeprivationSection({
  households,
}: {
  households: HouseholdDeprivation;
}) {
  const { t, f } = useI18n();
  const total = households.reduce((sum, count) => sum + count, 0);
  if (total === 0) {
    return null;
  }

  const rows: BarRow[] = households.map((count, dimensions) => ({
    key: String(dimensions),
    label: t.area.deprivation_levels[dimensions],
    fraction: count / total,
    value: f.percent(count / total),
    title: t.area.households_count(f.number(count)),
  }));

  return (
    <CardSection title={t.area.by_deprivation}>
      <BarList rows={rows} variant="people" />
      <p className="mt-1.5 mb-0 text-xs text-ink-2">
        {t.area.score(
          <strong className="font-mono text-ink">
            {f.decimal(deprivation_score(households), 2)}
          </strong>,
        )}
      </p>
    </CardSection>
  );
}
