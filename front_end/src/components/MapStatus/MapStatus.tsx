import { useI18n } from '../../i18n/useI18n';
import { cx } from '../../lib/cx';
import { CARD_TEXT } from '../../lib/styles';

const pill = cx(
    CARD_TEXT,
    'absolute bottom-[calc(var(--map-bottom-inset,0px)+24px)] left-1/2 z-1000 box-border -translate-x-1/2 border-2 px-3.5 py-2 text-xs font-bold whitespace-nowrap'
);

/**
 * Small pill over the bottom of the map for loading progress or a load error.
 */
export default function MapStatus({ loadingLabel, error }: { loadingLabel: string | null; error: Error | null }) {
    const { t } = useI18n();

    if (error) {
        return (
            <div className={cx(pill, 'border-ink border-l-8 border-l-crime bg-surface text-ink shadow-panel')} role="alert">
                {t.app.load_error(error.message)}
            </div>
        );
    }

    if (loadingLabel) {
        return (
            // Yellow, so dark text, edge and shadow in both themes
            <div className={cx(pill, 'border-brand-edge bg-brand text-brand-ink uppercase shadow-brand-panel')} role="status">
                {loadingLabel}
            </div>
        );
    }

    return null;
}
