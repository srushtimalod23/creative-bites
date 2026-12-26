import { getPipelineSteps } from "./liveOrderConfig";

export default function LiveOrderPipelineStepper({ status }) {
  const steps = getPipelineSteps(status);

  return (
    <div className="rounded-xl border border-stone-200 bg-stone-50/70 p-3">
      <p className="text-[10px] font-black uppercase tracking-wider text-slate-400 mb-2">
        Kitchen Progress Pipeline
      </p>
      <div className="grid grid-cols-4 gap-1.5 text-center">
        {steps.map((step) => (
          <div
            key={step.id}
            className={`rounded-lg py-1.5 px-1 text-[11px] font-bold transition ${
              step.current
                ? "bg-orange-500 text-white shadow-xs"
                : step.done
                ? "bg-emerald-100 text-emerald-800"
                : "bg-white text-slate-400 border border-stone-200"
            }`}
          >
            {step.label}
          </div>
        ))}
      </div>
    </div>
  );
}
