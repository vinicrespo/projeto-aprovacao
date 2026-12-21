import { brl } from "@/lib/format";

export function Stat({
  label,
  value,
  tone,
  sub,
}: {
  label: string;
  value: string;
  tone?: "pos" | "neg" | "neutral";
  sub?: string;
}) {
  const color = tone === "pos" ? "text-pos" : tone === "neg" ? "text-neg" : "text-txt";
  const dot = tone === "pos" ? "bg-pos" : tone === "neg" ? "bg-neg" : "bg-brand";
  return (
    <div className="card relative overflow-hidden">
      <span className={`absolute left-0 top-0 h-full w-1 ${dot} opacity-70`} />
      <div className="label flex items-center gap-1.5">{label}</div>
      <div className={`text-[1.35rem] sm:text-[1.6rem] leading-tight font-semibold tabular-nums ${color}`}>{value}</div>
      {sub && <div className="text-mut text-xs mt-1">{sub}</div>}
    </div>
  );
}

export function money(n: number) {
  return brl(n);
}
