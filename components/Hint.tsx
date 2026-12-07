import { useId } from "react";

const ALIGN = {
  left: "left-0",
  center: "left-1/2 -translate-x-1/2",
  right: "right-0",
};

// Infobulle accessible : visible au survol, au focus clavier et au toucher (mobile).
// Masquée par display:none (et non par transparence) pour ne jamais élargir la page sur mobile.
export default function Hint({
  text,
  label,
  align = "center",
}: {
  text: string;
  label: string;
  align?: keyof typeof ALIGN;
}) {
  const id = useId();
  return (
    <span className="group relative inline-flex align-middle">
      <button
        type="button"
        aria-label={label}
        aria-describedby={id}
        className="relative ml-1.5 inline-flex h-[17px] w-[17px] items-center justify-center rounded-full border border-ink before:absolute before:-inset-4 before:content-[''] text-[8.5px] font-semibold text-ink hover:bg-ink hover:text-paper focus:outline-none focus-visible:ring-2 focus-visible:ring-ink"
      >
        i
      </button>
      <span
        id={id}
        role="tooltip"
        className={`pointer-events-none absolute top-5 z-20 hidden w-64 max-w-[calc(100vw-2rem)] border-2 border-ink bg-paper px-3 py-2 text-xs font-normal normal-case leading-relaxed tracking-normal text-ink group-focus-within:block group-hover:block ${ALIGN[align]}`}
      >
        {text}
      </span>
    </span>
  );
}
