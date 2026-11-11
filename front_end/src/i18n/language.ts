// The interface language: English or Brazilian Portuguese.
//
// The lang attribute on <html> is the single source of truth (as the .dark class is for
// the theme), so every component reading it stays in sync. It follows the browser's
// preferred languages until the user picks one with the toggle, which is then remembered.

export type Lang = 'en' | 'pt';

export const LANGS: Lang[] = ['en', 'pt'];

const STORAGE_KEY = 'lang';

const root = document.documentElement;

/** Language of a BCP 47 tag such as "pt-BR" or "en-US", if it's one the app has */
const lang_of = (tag: string): Lang | null => {
    const primary = tag.toLowerCase().split('-')[0];
    return primary === 'pt' || primary === 'en' ? primary : null;
};

export const current_lang = (): Lang => lang_of(root.lang) ?? 'en';

export function saved_lang(): Lang | null {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        return saved === 'en' || saved === 'pt' ? saved : null;
    } catch {
        return null;
    }
}

/** The first of the browser's preferred languages that the app has, else English */
export function browser_lang(): Lang {
    const preferred = navigator.languages?.length ? navigator.languages : [navigator.language];
    for (const tag of preferred) {
        const lang = tag && lang_of(tag);
        if (lang) return lang;
    }
    return 'en';
}

export function save_lang(lang: Lang) {
    try {
        localStorage.setItem(STORAGE_KEY, lang);
    } catch {
        // Storage blocked (e.g. private mode): the choice just isn't remembered
    }
}

export function subscribe_lang(on_change: () => void) {
    const observer = new MutationObserver(on_change);
    observer.observe(root, { attributes: true, attributeFilter: ['lang'] });
    return () => observer.disconnect();
}
