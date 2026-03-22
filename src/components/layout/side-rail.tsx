import { figmaAssets } from "@/lib/figma-assets";
import { navItems } from "@/lib/mock-build-data";
import { cn } from "@/lib/utils";

function RailIcon({ icons, label }: { icons: string[]; label: string }) {
  return (
    <span className="relative size-4" aria-hidden="true">
      {icons.map((icon, index) => (
        <img
          key={`${label}-${icon}`}
          src={icon}
          alt=""
          className={cn("absolute size-4 object-contain", index === 0 ? "left-0 top-0" : "left-0 top-0")}
        />
      ))}
    </span>
  );
}

function RailButtons({ mobile = false }: { mobile?: boolean }) {
  return (
    <>
      {navItems.map((item) => (
        <button
          key={item.id}
          type="button"
          aria-label={item.label}
          className={cn(
            "relative flex items-center justify-center text-muted-foreground transition hover:bg-white/[0.04] hover:text-foreground",
            mobile ? "size-9 rounded-lg" : "h-10 w-12 border-r border-transparent",
            item.active && (mobile ? "bg-white/[0.06] text-foreground" : "border-r-[#489FFA] bg-white/[0.02] text-foreground"),
          )}
        >
          <RailIcon icons={item.icons} label={item.label} />
        </button>
      ))}
    </>
  );
}

export function MobileRail() {
  return (
    <div className="fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-black/95 px-4 py-3 backdrop-blur md:hidden">
      <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-3">
        <img src={figmaAssets.logo} alt="Torchlight logo" className="size-6" />
        <nav className="flex items-center gap-1 rounded-xl border border-white/10 bg-white/[0.02] p-1">
          <RailButtons mobile />
        </nav>
      </div>
    </div>
  );
}

export function SideRail() {
  return (
    <aside className="sticky top-0 hidden h-screen w-12 shrink-0 flex-col border-r border-white/10 bg-black md:flex">
      <div className="flex h-24 items-center justify-center">
        <img src={figmaAssets.logo} alt="Torchlight logo" className="size-8" />
      </div>
      <nav className="flex flex-1 flex-col items-center gap-2 pt-[7.375rem]">
        <RailButtons />
      </nav>
      <button
        type="button"
        aria-label="Info"
        className="mb-6 flex h-10 w-12 items-center justify-center text-muted-foreground transition hover:bg-white/[0.04] hover:text-foreground"
      >
        <RailIcon icons={figmaAssets.nav.info} label="Info" />
      </button>
    </aside>
  );
}
