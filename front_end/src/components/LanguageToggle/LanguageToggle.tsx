import { useI18n } from '../../i18n/useI18n';
import { LOCALES } from '../../lib/format';
import { cx } from '../../lib/cx';
import { BRAND_BUTTON, FOCUS_RING } from '../../lib/styles';

/**
 * Button switching between English and Portuguese; shows the language it switches to,
 * as the theme toggle shows the theme it switches to.
 */
export default function LanguageToggle({ className }: { className?: string }) {
    const { lang, t, set_lang } = useI18n();
    const next = lang === 'en' ? 'pt' : 'en';

    return (
        <button
            type="button"
            className={cx(BRAND_BUTTON, 'flex h-8 min-w-8 shrink-0 items-center justify-center px-1.5 text-xs', FOCUS_RING, className)}
            aria-label={t.links.to_other_language}
            title={t.links.to_other_language}
            onClick={() => set_lang(next)}
        >
            <span lang={LOCALES[next]} aria-hidden>{next.toUpperCase()}</span>
        </button>
    );
}
