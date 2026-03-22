import { ChevronDown, ChevronRight, Search } from "lucide-react";
import { gearSelectTendingItems } from "@/lib/mock-build-data";
import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import type { GearCategoryTree, GearSelectItem } from "@/types/build";

interface GearSelectPanelProps {
  categoryTree: GearCategoryTree;
  searchQuery: string;
  selectedCategoryId: string;
  expandedGroupIds: string[];
  items: GearSelectItem[];
  onSearchChange: (value: string) => void;
  onCategorySelect: (categoryId: string) => void;
  onGroupToggle: (groupId: string) => void;
  onItemSelect: (item: GearSelectItem) => void;
}

const qualityTextClassName = {
  legendary: "text-[#FFC043]",
  craft: "text-[#FF6AFD]",
} as const;

export function GearSelectPanel({
  categoryTree,
  searchQuery,
  selectedCategoryId,
  expandedGroupIds,
  items,
  onSearchChange,
  onCategorySelect,
  onGroupToggle,
  onItemSelect,
}: GearSelectPanelProps) {
  return (
    <div className="flex h-full flex-col px-4 pb-6 pt-7">
      <h2 className="text-[20px] font-bold leading-8 text-white">Select Item</h2>
      <Separator className="mt-4 bg-[#333333]" />

      <div className="mt-4 flex min-h-0 flex-1 flex-col gap-4">
        <section className="flex flex-col gap-2">
          <p className="text-[12px] font-medium text-[#757575]">Tending Item</p>
          <div className="flex flex-wrap gap-x-3 gap-y-1">
            {gearSelectTendingItems.map((item) => (
              <span
                key={item.id}
                className={cn(
                  "border-b text-[12px] font-medium leading-4",
                  item.quality === "legendary"
                    ? "border-[#FFC043]/70 text-[#FFC043]"
                    : "border-[#FF6AFD]/70 text-[#FF6AFD]"
                )}
              >
                {item.label}
              </span>
            ))}
          </div>
        </section>

        <section className="flex min-h-0 flex-1 flex-col gap-2">
          <p className="text-[12px] font-medium text-[#757575]">Advanced</p>

          <div className="grid min-h-0 flex-1 grid-cols-1 overflow-hidden border border-[#333333] min-[420px]:grid-cols-[192px_minmax(0,1fr)]">
            <div className="min-h-0 border-b border-[#333333] bg-[#161719] min-[420px]:border-b-0 min-[420px]:border-r">
              <ScrollArea className="h-full">
                <div className="pr-1">
                  <button
                    type="button"
                    onClick={() => onCategorySelect(categoryTree.all.id)}
                    className={cn(
                      "flex h-5 w-full items-center px-3 text-left text-[12px] leading-5 transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white/20",
                      selectedCategoryId === categoryTree.all.id
                        ? "bg-white/[0.08] font-medium text-white"
                        : "text-[#E2E2E2] hover:bg-white/[0.04]"
                    )}
                  >
                    {categoryTree.all.label}
                  </button>

                  {categoryTree.groups.map((group) => {
                    const isExpanded = expandedGroupIds.includes(group.id);
                    const hasSelection = group.children.some((child) => child.id === selectedCategoryId);

                    return (
                      <div key={group.id} className="pt-0.5">
                        <button
                          type="button"
                          aria-expanded={isExpanded}
                          onClick={() => onGroupToggle(group.id)}
                          className="flex h-6 w-full items-center gap-1 px-2 text-left text-[12px] font-medium text-[#757575] transition-colors hover:text-[#E2E2E2] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white/20"
                        >
                          {isExpanded ? <ChevronDown className="size-3" /> : <ChevronRight className="size-3" />}
                          <span className={cn(hasSelection && "text-[#E2E2E2]")}>{group.label}</span>
                        </button>

                        {isExpanded ? (
                          <div className="ml-3 border-l border-dashed border-[#333333] pl-3">
                            {group.children.map((child) => (
                              <button
                                key={child.id}
                                type="button"
                                onClick={() => onCategorySelect(child.id)}
                                className={cn(
                                  "flex min-h-[22px] w-full items-center rounded-[2px] px-1 text-left text-[12px] leading-[22px] transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white/20",
                                  selectedCategoryId === child.id
                                    ? "bg-white/[0.08] text-white"
                                    : "text-[#E2E2E2] hover:bg-white/[0.04]"
                                )}
                              >
                                {child.label}
                              </button>
                            ))}
                          </div>
                        ) : null}
                      </div>
                    );
                  })}
                </div>
              </ScrollArea>
            </div>

            <div className="flex min-h-0 flex-col bg-[#161719] p-3">
              <div className="relative shrink-0">
                <Input
                  value={searchQuery}
                  onChange={(event) => onSearchChange(event.target.value)}
                  placeholder="Search..."
                  className="h-6 rounded-[2px] border-[#333333] bg-black px-2 pr-7 text-[12px] text-white placeholder:text-[#757575] focus-visible:ring-1 focus-visible:ring-white/20"
                />
                <Search className="pointer-events-none absolute right-2 top-1/2 size-[13px] -translate-y-1/2 text-[#757575]" />
              </div>

              <ScrollArea className="mt-3 min-h-0 flex-1">
                <div className="flex flex-col gap-0.5 pr-1">
                  {items.length ? (
                    items.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => onItemSelect(item)}
                        className="flex h-6 items-center gap-2 rounded-[2px] px-0.5 text-left transition-colors hover:bg-white/[0.04] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white/20"
                      >
                        <img src={item.icon} alt="" className="size-6 shrink-0 object-contain" />
                        <span className={cn("truncate text-[14px] leading-6", qualityTextClassName[item.quality])}>
                          {item.name}
                        </span>
                      </button>
                    ))
                  ) : (
                    <div className="flex h-24 items-center justify-center text-[12px] text-[#757575]">
                      No items found.
                    </div>
                  )}
                </div>
              </ScrollArea>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
