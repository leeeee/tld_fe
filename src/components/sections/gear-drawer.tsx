import { useEffect, useMemo, useState } from "react";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
} from "@/components/ui/drawer";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Check, ChevronDown, ChevronLeft, Plus, Search } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  gearSelectCategoryTree,
  gearSelectDefaultExpandedGroups,
  gearSelectItems,
  gearSelectSlotConfigs,
} from "@/lib/mock-build-data";
import { GearSelectPanel } from "./gear-select-panel";
import type { GearCategoryTree, GearSelectItem, GearSlot } from "@/types/build";

interface GearDrawerProps {
  open: boolean;
  selectedSlot: GearSlot | null;
  showAllCategories?: boolean;
  onClose: () => void;
}

const qualityTitleClassName = {
  legendary: "text-[#FFC043]",
  craft: "text-[#FF6AFD]",
} as const;

export function GearDrawer({ open, selectedSlot, showAllCategories = false, onClose }: GearDrawerProps) {
  const [viewState, setViewState] = useState<"list" | "edit">("list");
  const [selectedItem, setSelectedItem] = useState<GearSelectItem | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [editSearchQuery, setEditSearchQuery] = useState("");
  const [isEditItemDropdownOpen, setIsEditItemDropdownOpen] = useState(false);
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>(gearSelectCategoryTree.all.id);
  const [expandedGroupIds, setExpandedGroupIds] = useState<string[]>([...gearSelectDefaultExpandedGroups]);

  const allCategoryIds = useMemo(
    () => gearSelectCategoryTree.groups.flatMap((group) => group.children.map((child) => child.id)),
    []
  );

  const categoryGroupByLeafId = useMemo(
    () =>
      Object.fromEntries(
        gearSelectCategoryTree.groups.flatMap((group) =>
          group.children.map((child) => [child.id, group.id])
        )
      ) as Record<string, string>,
    []
  );

  const activeSlotConfig = selectedSlot ? gearSelectSlotConfigs[selectedSlot.id] : null;

  const visibleCategoryIds = useMemo(() => {
    if (showAllCategories || !activeSlotConfig?.visibleCategoryIds.length) {
      return allCategoryIds;
    }

    const filteredIds = Array.from(
      new Set(activeSlotConfig.visibleCategoryIds.filter((categoryId) => categoryGroupByLeafId[categoryId]))
    );

    return filteredIds.length ? filteredIds : allCategoryIds;
  }, [activeSlotConfig, allCategoryIds, categoryGroupByLeafId, showAllCategories]);

  const visibleCategoryIdSet = useMemo(() => new Set(visibleCategoryIds), [visibleCategoryIds]);

  const visibleCategoryTree = useMemo<GearCategoryTree>(() => {
    const groups = gearSelectCategoryTree.groups
      .map((group) => ({
        ...group,
        children: group.children.filter((child) => visibleCategoryIdSet.has(child.id)),
      }))
      .filter((group) => group.children.length > 0);

    return groups.length ? { ...gearSelectCategoryTree, groups } : gearSelectCategoryTree;
  }, [visibleCategoryIdSet]);

  const defaultExpandedGroupIds = useMemo(() => {
    const visibleGroupIds = visibleCategoryTree.groups.map((group) => group.id);
    const matchingDefaultGroups = gearSelectDefaultExpandedGroups.filter((groupId) =>
      visibleGroupIds.includes(groupId)
    );

    return matchingDefaultGroups.length ? matchingDefaultGroups : visibleGroupIds;
  }, [visibleCategoryTree]);

  const safeDefaultCategoryId = useMemo(() => {
    const fallbackCategoryId = visibleCategoryTree.groups[0]?.children[0]?.id ?? gearSelectCategoryTree.all.id;

    if (!activeSlotConfig) {
      return fallbackCategoryId;
    }

    return visibleCategoryIdSet.has(activeSlotConfig.defaultCategoryId)
      ? activeSlotConfig.defaultCategoryId
      : fallbackCategoryId;
  }, [activeSlotConfig, visibleCategoryIdSet, visibleCategoryTree]);

  const visibleItems = useMemo(
    () => gearSelectItems.filter((item) => visibleCategoryIdSet.has(item.categoryId)),
    [visibleCategoryIdSet]
  );

  useEffect(() => {
    if (!open) {
      return;
    }

    const parentGroupId = categoryGroupByLeafId[safeDefaultCategoryId];

    setViewState("list");
    setSelectedItem(null);
    setSearchQuery("");
    setEditSearchQuery("");
    setIsEditItemDropdownOpen(false);
    setSelectedCategoryId(safeDefaultCategoryId);
    setExpandedGroupIds(
      parentGroupId
        ? Array.from(new Set([...defaultExpandedGroupIds, parentGroupId]))
        : [...defaultExpandedGroupIds]
    );
  }, [open, selectedSlot, safeDefaultCategoryId, categoryGroupByLeafId, defaultExpandedGroupIds]);

  const filteredItems = useMemo(() => {
    const normalizedSearch = searchQuery.trim().toLowerCase();

    return visibleItems.filter((item) => {
      const matchesCategory =
        selectedCategoryId === visibleCategoryTree.all.id || item.categoryId === selectedCategoryId;
      const matchesSearch = !normalizedSearch || item.name.toLowerCase().includes(normalizedSearch);
      return matchesCategory && matchesSearch;
    });
  }, [searchQuery, selectedCategoryId, visibleCategoryTree, visibleItems]);

  const editDropdownItems = useMemo(() => {
    const normalizedSearch = editSearchQuery.trim().toLowerCase();

    const items = visibleItems.filter((item) => {
      const matchesCategory =
        selectedCategoryId === visibleCategoryTree.all.id || item.categoryId === selectedCategoryId;
      const matchesSearch = !normalizedSearch || item.name.toLowerCase().includes(normalizedSearch);
      return matchesCategory && matchesSearch;
    });

    return {
      legendary: items.filter((item) => item.quality === "legendary"),
      craft: items.filter((item) => item.quality === "craft"),
    };
  }, [editSearchQuery, selectedCategoryId, visibleCategoryTree, visibleItems]);

  const handleSelectItem = (item: GearSelectItem) => {
    setSelectedItem(item);
    setViewState("edit");
    setIsEditItemDropdownOpen(false);
  };

  const handleCategorySelect = (categoryId: string) => {
    if (categoryId !== visibleCategoryTree.all.id && !visibleCategoryIdSet.has(categoryId)) {
      return;
    }

    setSelectedCategoryId(categoryId);

    const parentGroupId = categoryGroupByLeafId[categoryId];
    if (parentGroupId) {
      setExpandedGroupIds((current) =>
        current.includes(parentGroupId) ? current : [...current, parentGroupId]
      );
    }
  };

  const handleGroupToggle = (groupId: string) => {
    setExpandedGroupIds((current) =>
      current.includes(groupId)
        ? current.filter((item) => item !== groupId)
        : [...current, groupId]
    );
  };

  const handleBack = () => {
    setViewState("list");
    setSelectedItem(null);
    setIsEditItemDropdownOpen(false);
  };

  return (
    <Drawer direction="right" open={open} onOpenChange={(nextOpen) => !nextOpen && onClose()}>
      <DrawerContent className="inset-y-0 left-auto right-0 mt-0 h-full w-full max-w-[480px] rounded-none border-l border-white/10 bg-[#1B1C1D] text-foreground [&>div:first-child]:hidden outline-none">
        <DrawerHeader className="sr-only">
          <DrawerTitle>Select Item</DrawerTitle>
          <DrawerDescription>Select an item from the category tree and continue to edit.</DrawerDescription>
        </DrawerHeader>

        <div className="relative h-full w-full overflow-hidden">
          <div
            className={`absolute inset-0 transition-transform duration-300 ease-in-out ${
              viewState === "list" ? "translate-x-0" : "-translate-x-full"
            }`}
          >
            <GearSelectPanel
              categoryTree={visibleCategoryTree}
              searchQuery={searchQuery}
              selectedCategoryId={selectedCategoryId}
              expandedGroupIds={expandedGroupIds}
              items={filteredItems}
              onSearchChange={setSearchQuery}
              onCategorySelect={handleCategorySelect}
              onGroupToggle={handleGroupToggle}
              onItemSelect={handleSelectItem}
            />
          </div>

          {/* EDIT VIEW */}
          <div
            className={`absolute inset-0 flex flex-col transition-transform duration-300 ease-in-out ${
              viewState === "edit" ? "translate-x-0" : "translate-x-full"
            }`}
          >
            {/* Header */}
            <div className="flex flex-col px-6 pt-5 pb-4 shrink-0 border-b border-[#333]">
              <div className="flex items-center gap-3 mb-4">
                <button
                  onClick={handleBack}
                  className="flex items-center justify-center w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 transition-colors"
                >
                  <ChevronLeft className="w-4 h-4 text-white" />
                </button>
                <h2 className="text-xl font-bold text-white">Edit Item</h2>
              </div>
              
              {selectedItem && (
                <div className="flex items-start gap-4">
                  <div className="w-20 h-20 bg-gradient-to-b from-[#270718] to-[#8D1A58] shadow-[inset_0_0_0_1px_#FF459F] border-b-[3px] border-b-[#FF459F] shrink-0 relative overflow-hidden">
                    {selectedSlot?.frame && (
                      <img src={selectedSlot.frame} alt="" className="absolute inset-0 size-full object-cover opacity-80" />
                    )}
                  </div>
                  <div className="flex flex-col gap-1 min-w-0 flex-1">
                    <DropdownMenu open={isEditItemDropdownOpen} onOpenChange={setIsEditItemDropdownOpen}>
                      <DropdownMenuTrigger asChild>
                        <button className="flex items-center justify-between gap-2 rounded bg-white/5 px-2 py-1 text-left outline-none transition-colors hover:bg-white/10">
                          <span className={`truncate text-[16px] font-bold ${qualityTitleClassName[selectedItem.quality]}`}>
                            {selectedItem.name}
                          </span>
                          <ChevronDown
                            className={`h-4 w-4 shrink-0 text-white/40 transition-transform duration-200 ${
                              isEditItemDropdownOpen ? "rotate-180" : "rotate-0"
                            }`}
                          />
                        </button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="w-[300px] bg-[#1B1C1D] border-white/10 p-0 text-white flex flex-col max-h-[400px]">
                        <div className="p-3 border-b border-white/10 shrink-0">
                          <div className="relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8A8A8A]" />
                            <input 
                              type="text"
                              placeholder="Search"
                              value={editSearchQuery}
                              onChange={(e) => setEditSearchQuery(e.target.value)}
                              onKeyDown={(e) => e.stopPropagation()}
                              className="w-full bg-black h-9 rounded-[4px] pl-9 pr-3 text-[14px] text-white placeholder:text-[#8A8A8A] outline-none border border-transparent focus:border-white/20 transition-colors"
                            />
                          </div>
                        </div>
                        <ScrollArea className="flex-1 overflow-y-auto">
                          <div className="p-2 flex flex-col gap-4">
                            {/* Legendary Group */}
                            {editDropdownItems.legendary.length > 0 && (
                              <div className="flex flex-col gap-1">
                                <div className="px-2 py-1 text-[#8A8A8A] text-[12px] uppercase font-medium">
                                  Legendary
                                </div>
                                {editDropdownItems.legendary.map(item => (
                                  <DropdownMenuItem 
                                    key={item.id} 
                                    onSelect={() => handleSelectItem(item)}
                                    className={`flex items-center justify-between px-2 py-2 rounded-[4px] cursor-pointer ${
                                      selectedItem.id === item.id 
                                        ? 'bg-white/10' 
                                        : 'focus:bg-white/5 hover:bg-white/5'
                                    }`}
                                  >
                                    <span className={`text-[14px] ${qualityTitleClassName.legendary}`}>
                                      {item.name}
                                    </span>
                                    {selectedItem.id === item.id && (
                                      <Check className="w-4 h-4 text-[#FFE444]" />
                                    )}
                                  </DropdownMenuItem>
                                ))}
                              </div>
                            )}

                            {/* Craft Group */}
                            {editDropdownItems.craft.length > 0 && (
                              <div className="flex flex-col gap-1">
                                <div className="px-2 py-1 text-[#8A8A8A] text-[12px] uppercase font-medium">
                                  Craft
                                </div>
                                {editDropdownItems.craft.map(item => (
                                  <DropdownMenuItem 
                                    key={item.id} 
                                    onSelect={() => handleSelectItem(item)}
                                    className={`flex items-center justify-between px-2 py-2 rounded-[4px] cursor-pointer ${
                                      selectedItem.id === item.id 
                                        ? 'bg-white/10' 
                                        : 'focus:bg-white/5 hover:bg-white/5'
                                    }`}
                                  >
                                    <span className={`text-[14px] ${qualityTitleClassName.craft}`}>
                                      {item.name}
                                    </span>
                                    {selectedItem.id === item.id && (
                                      <Check className="w-4 h-4 text-[#FFE444]" />
                                    )}
                                  </DropdownMenuItem>
                                ))}
                              </div>
                            )}

                            {editDropdownItems.legendary.length === 0 && editDropdownItems.craft.length === 0 && (
                              <div className="px-2 py-4 text-center text-[#8A8A8A] text-[14px]">
                                No items found
                              </div>
                            )}
                          </div>
                        </ScrollArea>
                      </DropdownMenuContent>
                    </DropdownMenu>
                    <span className="text-[#8A8A8A] text-[12px]">{selectedItem.type}</span>
                    <span className="text-[#FFE444] text-[12px] font-bold mt-3">LV.{selectedItem.level}</span>
                  </div>
                </div>
              )}
            </div>

            <ScrollArea className="flex-1">
              <div className="p-6 flex flex-col gap-6">
                {/* Stats Row */}
                {selectedItem && (
                  <div className="flex items-center justify-between border-y border-white/20 py-2">
                    {selectedItem.stats.map((stat, index) => (
                      <div key={`${stat.label}-${index}`} className="flex-1 text-center">
                        <span className="text-[#F5F5F5] text-[12px] font-bold">{stat.value} </span>
                        <span className="text-[#8A8A8A] text-[12px] font-medium">{stat.label}</span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Edit Sections */}
                <div className="flex flex-col gap-4">
                  
                  {/* Base Affixes */}
                  <div className="flex flex-col gap-2">
                    <span className="text-[#8A8A8A] text-[12px]">Base Affixes</span>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <button className="flex items-center gap-2 h-[34px] px-3 bg-white/[0.03] rounded-[4px] outline outline-1 outline-white/20 hover:bg-white/[0.06] transition-colors -outline-offset-[0.5px]">
                          <Plus className="w-4 h-4 text-[#757575]" />
                          <span className="text-[#757575] text-[14px] font-medium">Add a Base Affix</span>
                        </button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="start" className="w-[300px] bg-[#1B1C1D] border-white/10 text-white">
                        <DropdownMenuItem className="focus:bg-white/10 focus:text-white cursor-pointer">Physical DMG +10%</DropdownMenuItem>
                        <DropdownMenuItem className="focus:bg-white/10 focus:text-white cursor-pointer">Max Life +50</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>

                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <button className="flex items-center gap-2 h-[34px] px-3 bg-white/[0.03] rounded-[4px] outline outline-1 outline-white/20 hover:bg-white/[0.06] transition-colors -outline-offset-[0.5px]">
                          <Plus className="w-4 h-4 text-[#757575]" />
                          <span className="text-[#757575] text-[14px] font-medium">Add a Dream Affix</span>
                        </button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="start" className="w-[300px] bg-[#1B1C1D] border-white/10 text-white">
                        <DropdownMenuItem className="focus:bg-white/10 focus:text-white cursor-pointer">Dream Mod A</DropdownMenuItem>
                        <DropdownMenuItem className="focus:bg-white/10 focus:text-white cursor-pointer">Dream Mod B</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>

                  {/* Table of Contents / Sequence */}
                  <div className="flex flex-col gap-2 mt-2">
                    <span className="text-[#8A8A8A] text-[12px]">Sequence</span>
                    
                    <Accordion type="single" collapsible className="w-full">
                      <AccordionItem value="tower" className="border-none">
                        <AccordionTrigger className="flex items-center justify-between h-[34px] px-3 bg-white/[0.03] rounded-[4px] outline outline-1 outline-white/20 hover:bg-white/[0.06] transition-colors -outline-offset-[0.5px] py-0 hover:no-underline">
                          <div className="flex items-center gap-2">
                            <Plus className="w-4 h-4 text-[#757575]" />
                            <span className="text-[#757575] text-[14px] font-medium">Add a Tower Sequence</span>
                          </div>
                        </AccordionTrigger>
                        <AccordionContent className="pt-2 pb-0">
                          <div className="p-3 bg-white/5 rounded border border-white/10 text-white/70 text-sm">
                            Configure your tower sequence settings here.
                          </div>
                        </AccordionContent>
                      </AccordionItem>
                    </Accordion>
                  </div>

                  {/* Pre-fix */}
                  <div className="flex flex-col gap-2 mt-2">
                    <span className="text-[#8A8A8A] text-[12px]">Pre-fix (0/3)</span>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <button className="flex items-center gap-2 h-[34px] px-3 bg-white/[0.03] rounded-[4px] outline outline-1 outline-white/20 hover:bg-white/[0.06] transition-colors -outline-offset-[0.5px]">
                          <Plus className="w-4 h-4 text-[#757575]" />
                          <span className="text-[#757575] text-[14px] font-medium">Add a Pre-fix</span>
                        </button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="start" className="w-[300px] bg-[#1B1C1D] border-white/10 text-white">
                        <DropdownMenuItem className="focus:bg-white/10 focus:text-white cursor-pointer">Pre-fix 1</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>

                  {/* Suffix */}
                  <div className="flex flex-col gap-2 mt-2">
                    <span className="text-[#8A8A8A] text-[12px]">Suffix (0/3)</span>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <button className="flex items-center gap-2 h-[34px] px-3 bg-white/[0.03] rounded-[4px] outline outline-1 outline-white/20 hover:bg-white/[0.06] transition-colors -outline-offset-[0.5px]">
                          <Plus className="w-4 h-4 text-[#757575]" />
                          <span className="text-[#757575] text-[14px] font-medium">Add a Suffix</span>
                        </button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="start" className="w-[300px] bg-[#1B1C1D] border-white/10 text-white">
                        <DropdownMenuItem className="focus:bg-white/10 focus:text-white cursor-pointer">Suffix 1</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>

                </div>
              </div>
            </ScrollArea>

            {/* Footer */}
            <div className="p-4 border-t border-white/30 bg-[#333333] shadow-[0_-4px_12px_2px_rgba(0,0,0,0.5)] shrink-0 z-10">
              <DrawerClose asChild>
                <Button className="w-full bg-[#FFE53B] text-black hover:bg-[#FFE53B]/90 font-semibold h-10 rounded-[4px]">
                  Confirm
                </Button>
              </DrawerClose>
            </div>
          </div>

        </div>
      </DrawerContent>
    </Drawer>
  );
}