import { Button } from "@/components/ui/button";
import { figmaAssets } from "@/lib/figma-assets";

export function TopHeader() {
  return (
    <header className="flex flex-col gap-6 xl:flex-row xl:items-start xl:justify-between">
      <div className="flex flex-col gap-2">
        <h1 className="text-[1.75rem] font-semibold leading-[1.25] tracking-[-0.02em] text-foreground xl:text-[2rem]">
          Torchlight:Infinite Build Planer
        </h1>
        <p className="text-base text-[#94979C]">Welcome back!</p>
      </div>
      <div className="flex flex-wrap items-center gap-3 xl:justify-end">
        <Button
          variant="outline"
          className="h-10 rounded-lg border-[#373A41] bg-transparent px-4 text-[0.875rem] font-semibold text-[#CECFD2] hover:bg-white/[0.03] hover:text-foreground"
        >
          Secondary
        </Button>
        <Button
          variant="outline"
          className="h-10 rounded-lg border-[#373A41] bg-transparent px-4 text-[0.875rem] font-semibold text-[#CECFD2] hover:bg-white/[0.03] hover:text-foreground"
        >
          <img src={figmaAssets.topActions.import} alt="" className="size-4" aria-hidden="true" />
          Import
        </Button>
        <Button className="h-10 rounded-lg bg-game-blue px-4 text-[0.875rem] font-semibold text-white hover:bg-game-blue/90">
          <img src={figmaAssets.topActions.add} alt="" className="size-4" aria-hidden="true" />
          Add
        </Button>
      </div>
    </header>
  );
}
