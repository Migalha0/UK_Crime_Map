import type { Lang } from '../i18n/language';

/** BCP 47 tag of each interface language, for <html lang> and number and date formatting */
export const LOCALES: Record<Lang, string> = { en: 'en-GB', pt: 'pt-BR' };

const month_formats = {
    short: { month: 'short' },                      // Apr
    short_year: { month: 'short', year: 'numeric' }, // Apr 2026
    long: { month: 'long', year: 'numeric' },        // April 2026
} satisfies Record<string, Intl.DateTimeFormatOptions>;

export type MonthStyle = keyof typeof month_formats;

/** Numbers and dates written the way the interface language writes them ("1,234.5" or "1.234,5") */
export interface Formatters {
    number: (value: number) => string;
    /** Fixed number of decimal places */
    decimal: (value: number, digits: number) => string;
    /** A 0..1 fraction as a percentage, e.g. "12.3%" */
    percent: (fraction: number, digits?: number) => string;
    /** Correlation coefficient as "+0.32" / "−0.31", or "–" when undefined */
    rho: (rho: number) => string;
    /** Distance in km, one decimal under 10 km */
    km: (km: number) => string;
    /** A YYYY-MM month for display */
    month: (month: string, style?: MonthStyle) => string;
    /** A label already written with "." decimals (e.g. a map legend's "0.5") in this language's style */
    decimal_text: (text: string) => string;
}

function make_formatters(lang: Lang): Formatters {
    const locale = LOCALES[lang];
    const decimal_formats = new Map<number, Intl.NumberFormat>();

    const decimal = (value: number, digits: number) => {
        let format = decimal_formats.get(digits);
        if (!format) {
            format = new Intl.NumberFormat(locale, { minimumFractionDigits: digits, maximumFractionDigits: digits });
            decimal_formats.set(digits, format);
        }
        return format.format(value);
    };

    return {
        number: value => value.toLocaleString(locale),
        decimal,
        percent: (fraction, digits = 1) => `${decimal(fraction * 100, digits)}%`,
        rho: rho => Number.isFinite(rho)
            ? `${rho > 0 ? '+' : rho < 0 ? '−' : ''}${decimal(Math.abs(rho), 2)}`
            : '–',
        km: km => `${decimal(km, km < 10 ? 1 : 0)} km`,
        month: (month, style = 'short') => {
            const [year, month_number] = month.split('-').map(Number);
            const text = new Date(Date.UTC(year, month_number - 1))
                .toLocaleString(locale, { ...month_formats[style], timeZone: 'UTC' });
            // Portuguese writes month names in lower case ("agosto de 2026"); they start a label here
            return text.charAt(0).toLocaleUpperCase(locale) + text.slice(1);
        },
        decimal_text: text => lang === 'pt' ? text.replace(/(\d)\.(\d)/g, '$1,$2') : text,
    };
}

export const FORMATTERS: Record<Lang, Formatters> = { en: make_formatters('en'), pt: make_formatters('pt') };
