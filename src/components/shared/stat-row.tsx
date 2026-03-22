import { cn } from "@/lib/utils";

interface StatRowProps {
  label: string;
  value: string;
  strong?: boolean;
}

export function StatRow({ label, value, strong }: StatRowProps) {
  return (
    <div className="flex items-center gap-3 py-0.5 text-sm leading-7">
      <span className="shrink-0 font-medium text-white/70">{label}</span>
      <span className="h-px flex-1 border-t border-dashed border-white/8" />
      <span className={cn("font-bold text-[#F5F5F5]", strong && "text-[#F5F5F5]")}>{value}</span>
    </div>
  );
}
