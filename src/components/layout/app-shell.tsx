import { HeroTraitSection } from "@/components/sections/hero-trait-section";
import { SkillSection } from "@/components/sections/skill-section";
import { GearSection } from "@/components/sections/gear-section";
import { TalentSection } from "@/components/sections/talent-section";
import { DivinitySlateSection } from "@/components/sections/divinity-slate-section";
import { PactspiritDestinySection } from "@/components/sections/pactspirit-destiny-section";
import { MobileRail, SideRail } from "@/components/layout/side-rail";
import { StatsPanel } from "@/components/layout/stats-panel";
import { TopHeader } from "@/components/layout/top-header";
import { ScrollArea } from "@/components/ui/scroll-area";
import { themeTokens } from "@/lib/theme-tokens";

export function AppShell() {
  return (
    <div className={`min-h-screen ${themeTokens.page}`}>
      <MobileRail />
      <div className="flex min-h-screen bg-transparent">
        <SideRail />
        <main className="flex-1 overflow-x-hidden">
          <div className="mx-auto flex max-w-[1280px] flex-col px-4 pb-8 pt-20 md:px-8 md:pt-6">
            <TopHeader />
            <div className="mt-8 grid gap-8 xl:grid-cols-[minmax(0,800px)_384px] xl:items-start xl:gap-8">
              <ScrollArea className="xl:h-[calc(100vh-9rem)]">
                <div className="flex flex-col gap-8 pb-8">
                  <div className="grid gap-8 xl:grid-cols-[24rem_24rem] xl:items-start">
                    <HeroTraitSection />
                    <SkillSection />
                  </div>
                  <GearSection />
                  <div className="grid gap-8 xl:grid-cols-[24rem_24rem] xl:items-start">
                    <TalentSection />
                    <DivinitySlateSection />
                  </div>
                  <PactspiritDestinySection />
                </div>
              </ScrollArea>
              <div className="xl:sticky xl:top-6">
                <StatsPanel />
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
