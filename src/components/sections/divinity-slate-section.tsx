import { SectionHeader } from "@/components/shared/section-header";
import { figmaAssets } from "@/lib/figma-assets";
import { divinityGrid, divinityNodes } from "@/lib/mock-build-data";

export function DivinitySlateSection() {
  let nodeIndex = 0;

  return (
    <section className="flex flex-col gap-4">
      <SectionHeader title="Divinity Slate" actions={figmaAssets.sectionActions.divinity} />
      <div className="flex items-center justify-center px-[43px] py-[7px]">
        <div className="grid gap-0">
          {divinityGrid.map((row, rowIndex) => (
            <div key={rowIndex} className="flex justify-center gap-0">
              {row.map((cell, cellIndex) => {
                if (!cell) {
                  return <div key={`${rowIndex}-${cellIndex}`} className="size-[50px]" />;
                }

                const node = divinityNodes[nodeIndex];
                nodeIndex += 1;

                return <img key={`${rowIndex}-${cellIndex}`} src={node} alt="" className="size-[50px] object-contain" aria-hidden="true" />;
              })}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
