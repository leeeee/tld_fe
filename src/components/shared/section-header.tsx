import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  title: string;
  actions?: string[];
  className?: string;
}

export function SectionHeader({ title, actions = [], className }: SectionHeaderProps) {
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-lg font-semibold leading-10 text-foreground">{title}</h2>
        <div className="flex items-center gap-0.5">
          {actions.map((icon, index) => (
            <Button
              key={`${title}-${index}`}
              type="button"
              variant="ghost"
              size="icon"
              className="size-10 rounded-lg text-muted-foreground hover:bg-white/[0.03] hover:text-foreground"
            >
              <img src={icon} alt="" className="size-4 object-contain opacity-80" aria-hidden="true" />
            </Button>
          ))}
        </div>
      </div>
      <Separator className="bg-[#16181C]" />
    </div>
  );
}
