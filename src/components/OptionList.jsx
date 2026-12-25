import { CheckIcon } from './icons.jsx';

export default function OptionList({ question, selected, onSelect, labelledBy, name }) {
  return (
    <fieldset aria-labelledby={labelledBy} className="space-y-3">
      {question.options.map((option) => {
        const on = selected === option.style;
        return (
          <label
            key={option.style}
            className={`flex min-h-14 items-center gap-3 px-5 py-4 transition-colors duration-150 has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-3 has-[:focus-visible]:outline-ring ${
              on
                ? 'keping-sm border-2 border-primary bg-tint font-semibold'
                : 'rounded-md border-[1.5px] border-control bg-surface hover:bg-tint'
            }`}
          >
            <input
              type="radio"
              name={name}
              value={option.style}
              checked={on}
              onChange={() => onSelect(option.style)}
              className="sr-only"
            />
            <span className="flex-1 text-[1.0625rem] leading-snug">{option.label}</span>
            <span className="grid size-6 shrink-0 place-items-center text-primary" aria-hidden="true">
              {on && <CheckIcon draw className="size-5" />}
            </span>
          </label>
        );
      })}
    </fieldset>
  );
}
