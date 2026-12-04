import { useTranslation } from "react-i18next";

interface ContextSliderProps {
  value: number;
  recommended: number;
  max: number;
  onChange: (value: number) => void;
}

const MIN_CONTEXT = 512;
// Must match the thumb width set for .context-slider in index.css
const THUMB_WIDTH_PX = 16;

// The thumb travels across the track minus its own width, so its center is offset by half
function thumbCenter(ratio: number): string {
  return `calc(${THUMB_WIDTH_PX / 2}px + (100% - ${THUMB_WIDTH_PX}px) * ${ratio})`;
}

// Powers of two from 512 up to the model max, plus the max and recommended values themselves
export function contextSteps(max: number, recommended: number): number[] {
  const steps = new Set<number>([max, recommended]);
  for (let size = MIN_CONTEXT; size < max; size *= 2) steps.add(size);
  return [...steps].filter((size) => size <= max).sort((a, b) => a - b);
}

export function ContextSlider({ value, recommended, max, onChange }: ContextSliderProps) {
  const { t, i18n } = useTranslation();
  const steps = contextSteps(max, recommended);
  const index = Math.max(0, steps.indexOf(value));
  const recommendedIndex = steps.indexOf(recommended);
  const last = Math.max(1, steps.length - 1);
  const number = (n: number) => new Intl.NumberFormat(i18n.resolvedLanguage).format(n);

  return (
    <div>
      <div className="mb-2 flex items-baseline justify-between text-sm">
        <label htmlFor="context-slider" className="text-neutral-300">
          {t("recommendation.context.label")}
        </label>
        <span className="text-neutral-100 tabular-nums">
          {t("recommendation.context.tokens", { value: number(value) })}
        </span>
      </div>
      <input
        id="context-slider"
        type="range"
        min={0}
        max={last}
        step={1}
        value={index}
        onChange={(e) => {
          const next = steps[Number(e.currentTarget.value)];
          if (next !== undefined) onChange(next);
        }}
        className="context-slider w-full"
      />
      <div className="relative mt-1 h-5 text-xs text-neutral-500">
        <span className="absolute left-0">{number(steps[0] ?? MIN_CONTEXT)}</span>
        <span className="absolute right-0">{number(max)}</span>
        {recommendedIndex >= 0 && (
          <button
            type="button"
            onClick={() => onChange(recommended)}
            className="absolute -translate-x-1/2 whitespace-nowrap text-sky-400 hover:text-sky-300"
            style={{ left: thumbCenter(recommendedIndex / last) }}
          >
            ▲ {t("recommendation.context.recommended")}
          </button>
        )}
      </div>
    </div>
  );
}
