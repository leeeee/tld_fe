import { SectionHeader } from "@/components/shared/section-header";
import { figmaAssets } from "@/lib/figma-assets";
import { talentRows } from "@/lib/mock-build-data";

export function TalentSection() {
  return (
    <section className="flex flex-col gap-4">
      <SectionHeader title="Talent" actions={figmaAssets.sectionActions.talent} />
      <div className="flex justify-start px-0 pt-[7px]">
        <div className="flex w-full max-w-[300px] flex-col gap-6">
          {talentRows.map((row) => {
            const connectorWidth = row.nodes.length === 3 ? "w-[226px]" : "w-[106px]";

            return (
              <div key={row.id} className="relative flex h-[60px] items-center gap-[60px]">
                <div className={`absolute left-[45px] top-[28px] h-1 bg-[#85888E] ${connectorWidth}`} />
                {row.nodes.map((node, index) => (
                  <img key={`${row.id}-${index}`} src={node} alt="" className="relative size-[60px] object-contain" aria-hidden="true" />
                ))}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
