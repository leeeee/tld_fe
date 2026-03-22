import { SectionHeader } from "@/components/shared/section-header";
import { figmaAssets } from "@/lib/figma-assets";
import { heroTraitStages } from "@/lib/mock-build-data";

export function HeroTraitSection() {
  return (
    <section className="flex flex-col gap-4">
      <SectionHeader title="Hero Trait" actions={figmaAssets.sectionActions.hero} />
      <div className="flex flex-col gap-3">
        <div className="flex h-[72px] items-center gap-3 border border-black bg-[#13161B] px-3">
          <img src={figmaAssets.hero.select} alt="" className="size-12 object-contain" aria-hidden="true" />
          <p className="text-base font-medium text-[#757575]">Select your Hero</p>
        </div>
        <div className="grid grid-cols-4 gap-2">
          {heroTraitStages.map((stage) => (
            <div key={stage.level} className="overflow-hidden border border-black bg-[#13161B]">
              <div className="flex h-5 items-center justify-center bg-black text-[13px] font-medium text-[#94979C]">
                {stage.level}
              </div>
              <div className="relative h-[223px] bg-[#13161B]">
                <img src={stage.icon} alt={stage.level} className="absolute left-1/2 top-3 w-9 -translate-x-1/2 object-contain opacity-80" />
                {stage.relic ? (
                  <img
                    src={stage.relic}
                    alt=""
                    className="absolute bottom-4 left-1/2 w-[54px] -translate-x-1/2 object-contain opacity-80"
                    aria-hidden="true"
                  />
                ) : null}
            
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
