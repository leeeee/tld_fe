import { SectionHeader } from "@/components/shared/section-header";
import { figmaAssets } from "@/lib/figma-assets";
import { pactRows } from "@/lib/mock-build-data";

export function PactspiritDestinySection() {
  return (
    <section className="flex flex-col gap-4">
      <SectionHeader title="Pactspirit & Destiny" actions={figmaAssets.sectionActions.pact} />
      <div className="flex flex-col gap-2">
        {pactRows.map((row) => (
          <div key={row.id} className="flex h-20 border border-black bg-[#13161B]">
            <div className="flex w-20 shrink-0 items-center justify-center border-r border-black">
              <img src={row.icon} alt="" className="w-[23px] object-contain" aria-hidden="true" />
            </div>
            <div className="flex flex-1 items-center justify-center px-6 text-base text-[#545454]">{row.text}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
