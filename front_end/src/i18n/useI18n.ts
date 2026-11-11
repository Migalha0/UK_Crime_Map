import { useSyncExternalStore } from 'react';

import { STRINGS, type Strings } from './strings';
import { browser_lang, current_lang, save_lang, saved_lang, subscribe_lang, type Lang } from './language';
import { FORMATTERS, LOCALES, type Formatters } from '../lib/format';

/** Switch the page to a language: <html lang>, which every component follows, plus the title and description */
function apply_lang(lang: Lang) {
    document.documentElement.lang = LOCALES[lang];
    document.title = STRINGS[lang].meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', STRINGS[lang].meta.description);
}

// Before the first render: the saved choice, else the browser's language
apply_lang(saved_lang() ?? browser_lang());

// Keep following the browser's language while the user hasn't chosen one
window.addEventListener('languagechange', () => {
    if (!saved_lang()) apply_lang(browser_lang());
});

export interface I18n {
    lang: Lang;
    /** Interface text in the current language */
    t: Strings;
    /** Number and date formatting for the current language */
    f: Formatters;
    /** Switch language and remember the choice */
    set_lang: (lang: Lang) => void;
}

const set_lang = (lang: Lang) => {
    apply_lang(lang);
    save_lang(lang);
};

/**
 * The interface language and its text. Components using this re-render when it changes.
 */
export function useI18n(): I18n {
    const lang = useSyncExternalStore(subscribe_lang, current_lang);
    return { lang, t: STRINGS[lang], f: FORMATTERS[lang], set_lang };
}
