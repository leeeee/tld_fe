import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

interface IconSlotProps {
  frame: string;
  marker: string;
  label: string;
  tall?: boolean;
  className?: string;
}

export function IconSlot({ frame, marker, label, tall, className }: IconSlotProps) {
  return (
    <TooltipProvider delayDuration={100}>
      <Tooltip>
        <TooltipTrigger asChild>
          <div
            className={cn(
              "group relative flex shrink-0 items-center justify-center overflow-hidden border border-[#2C3238] bg-[#13161B] transition duration-200 hover:border-white/20",
              tall ? "h-[172px] w-[95px]" : "size-20",
              className,
            )}
          >
            <img src={frame} alt="" aria-hidden="true" className="absolute inset-0 size-full object-cover opacity-80" />
            <img src={marker} alt="" className="relative z-10 w-[23px] object-contain opacity-90" aria-hidden="true" />
          </div>
        </TooltipTrigger>
        <TooltipContent className="border-white/10 bg-game-panel text-xs text-foreground">
          {label}
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
