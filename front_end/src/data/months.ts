import manifest from './crime_manifest.json';

// Months with a crime file in /public/data/crime, kept up to date by
// data_processing/scripts/update_crime_data.mjs (oldest first)
export const MONTHS: string[] = manifest.months;

export const LATEST_MONTH = MONTHS[MONTHS.length - 1];

// { '2023': ['2023-05', ...], ... }
export const MONTHS_BY_YEAR = MONTHS.reduce<Record<string, string[]>>((years, month) => {
    (years[month.slice(0, 4)] ??= []).push(month);
    return years;
}, {});

// Months are formatted for display by the Formatters in lib/format.ts
