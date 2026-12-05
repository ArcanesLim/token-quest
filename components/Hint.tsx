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
  label = "More info",
  align = "center",
}: {
  text: string;
  label?: string;
  align?: keyof typeof ALIGN;
}) {
  const id = useId();
  return (
    <span className="group relative inline-flex align-middle">
      <button
        type="button"
        aria-label={label}
        aria-describedby={id}
        className="ml-1.5 inline-flex h-4 w-4 items-center justify-center rounded-full border border-slate-600 text-[10px] font-semibold text-slate-400 hover:border-slate-400 hover:text-slate-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
      >
        i
      </button>
      <span
        id={id}
        role="tooltip"
        className={`pointer-events-none absolute top-6 z-20 hidden w-64 max-w-[calc(100vw-2rem)] rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-xs font-normal normal-case leading-relaxed tracking-normal text-slate-300 shadow-xl group-focus-within:block group-hover:block ${ALIGN[align]}`}
      >
        {text}
      </span>
    </span>
  );
}
