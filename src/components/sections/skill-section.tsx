import { SectionHeader } from "@/components/shared/section-header";
import { Separator } from "@/components/ui/separator";
import { figmaAssets } from "@/lib/figma-assets";
import { featuredSkill, supportGroups } from "@/lib/mock-build-data";
import { cn } from "@/lib/utils";

const hexClip = {
  clipPath: "polygon(25% 6.7%, 75% 6.7%, 100% 50%, 75% 93.3%, 25% 93.3%, 0 50%)",
};

function EmptyHex({ large = false }: { large?: boolean }) {
  return (
    <div
      className={cn(
        "border border-black/30 bg-[#1C2230]",
        large ? "size-7" : "size-[18px]",
      )}
      style={hexClip}
    />
  );
}

function SupportRow({ icon, slotCount }: { icon: string; slotCount: number }) {
  return (
    <div className="flex h-[60px] items-center justify-between bg-[#13161B] px-3">
      <img src={icon} alt="" className="h-9 w-9 object-contain" aria-hidden="true" />
      <div className="flex items-center gap-1.5">
        {Array.from({ length: slotCount }).map((_, index) => (
          <EmptyHex key={index} />
        ))}
      </div>
    </div>
  );
}

export function SkillSection() {
  const upperRows = supportGroups.slice(0, 4);
  const lowerRows = supportGroups.slice(4);

  return (
    <section className="flex flex-col gap-4">
      <SectionHeader title="Skill" actions={figmaAssets.sectionActions.skill} />
      <div className="flex flex-col gap-3">
        <div className="bg-black">
          <div className="flex h-[72px] items-center gap-3 border border-black bg-[#13161B] px-3">
            <img src={featuredSkill.icon} alt="" className="size-12 object-contain" aria-hidden="true" />
            <div className="flex min-w-0 flex-1 items-center gap-3">
              <div className="flex min-w-[4.875rem] flex-col leading-tight">
                <p className="text-sm font-bold text-[#94979C]">{featuredSkill.title}</p>
                <p className="text-xs text-[#94979C]">{featuredSkill.subtitle}</p>
              </div>
              <Separator orientation="vertical" className="h-9 bg-white/10" />
              <div className="ml-auto flex items-center gap-1.5">
                {Array.from({ length: featuredSkill.slotCount }).map((_, index) => (
                  <EmptyHex key={index} large />
                ))}
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-px bg-black">
            {upperRows.map((group) => (
              <SupportRow key={group.id} icon={group.icon} slotCount={group.slotCount} />
            ))}
          </div>
        </div>
        <div className="grid grid-cols-2 gap-px bg-black">
          {lowerRows.map((group) => (
            <SupportRow key={group.id} icon={group.icon} slotCount={group.slotCount} />
          ))}
        </div>
      </div>
    </section>
  );
}
