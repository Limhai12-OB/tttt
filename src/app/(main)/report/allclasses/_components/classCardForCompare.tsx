"use client";

type ClassSubmissionCardProps = {
  className: string;
  submitted: number;
  total: number;
};

export default function ClassSubmissionCard({
  className = "SR Class",
  submitted = 20,
  total = 20,
}: ClassSubmissionCardProps) {
  const percentage = total === 0 ? 0 : (submitted / total) * 100;

  return (
    <div className="w-full h-full rounded-xl border border-slate-100 bg-white p-3 shadow-sm">
      <h3 className="text-2xl font-semibold text-slate-800">{className}</h3>
      <div className="mt-2 h-px w-full bg-slate-100" />
      <div className="mt-4 flex items-end gap-1">
        <span className="text-2xl font-bold leading-none text-slate-900">
          {submitted}
        </span>
        <span className="mb-0.5 text-xs font-semibold text-slate-700">
          /{total}
        </span>

        <span className="mb-0.5 text-[10px] font-semibold text-emerald-500">
          submitted
        </span>
      </div>
      <div className="mt-4 flex h-4 w-full gap-1.5">
        <div
          className="h-full rounded-md bg-purple-600"
          style={{ width: `${Math.min(percentage, 100) * 0.35}%` }}
        />
        <div className="h-full flex-1 rounded-md bg-purple-700" />
      </div>
    </div>
  );
}
