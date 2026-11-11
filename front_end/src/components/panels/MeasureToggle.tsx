import Segmented from '../ui/Segmented';
import { useI18n } from '../../i18n/useI18n';

/** The two ways the precomputed panels measure each crime type in an area */
export type Measure = 'mix' | 'rate';

/**
 * Switch between the mix and rate measures.
 */
export default function MeasureToggle({ measure, onChange }: { measure: Measure; onChange: (measure: Measure) => void }) {
    const { t } = useI18n();
    const options: { value: Measure; label: string }[] = [
        { value: 'mix', label: t.measure.mix },
        { value: 'rate', label: t.measure.rate },
    ];

    return <Segmented label={t.measure.label} options={options} value={measure} onChange={onChange} />;
}
