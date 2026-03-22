import { useState } from "react";
import { SectionHeader } from "@/components/shared/section-header";
import { IconSlot } from "@/components/shared/icon-slot";
import { Button } from "@/components/ui/button";
import { GearDrawer } from "./gear-drawer";
import { figmaAssets } from "@/lib/figma-assets";
import { gearSlots } from "@/lib/mock-build-data";
import type { GearSlot } from "@/types/build";

export function GearSection() {
  const [selectedSlot, setSelectedSlot] = useState<GearSlot | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [showAllCategories, setShowAllCategories] = useState(false);
  const weapons = gearSlots.filter((slot) => slot.tall);
  const armor = gearSlots.filter((slot) => !slot.tall);

  const handleOpenSlotDrawer = (slot: GearSlot) => {
    setSelectedSlot(slot);
    setShowAllCategories(false);
    setIsDrawerOpen(true);
  };

  const handleOpenCraftDrawer = () => {
    setSelectedSlot(null);
    setShowAllCategories(true);
    setIsDrawerOpen(true);
  };

  const handleCloseDrawer = () => {
    setIsDrawerOpen(false);
    setSelectedSlot(null);
    setShowAllCategories(false);
  };

  return (
    <section className="flex flex-col gap-4">
      <SectionHeader title="Gear" actions={figmaAssets.sectionActions.gear} />
      <div className="grid gap-4 xl:grid-cols-[minmax(0,571px)_196px] xl:items-start">
        <div className="grid gap-3 lg:grid-cols-[95px_95px_minmax(0,1fr)]">
          {weapons.map((slot) => (
            <button
              key={slot.id}
              type="button"
              aria-label={slot.label}
              onClick={() => handleOpenSlotDrawer(slot)}
              className="text-left outline-none"
            >
              <IconSlot frame={slot.frame} marker={slot.marker} label={slot.label} tall />
            </button>
          ))}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {armor.map((slot) => (
              <button
                key={slot.id}
                type="button"
                aria-label={slot.label}
                onClick={() => handleOpenSlotDrawer(slot)}
                className="text-left outline-none"
              >
                <IconSlot frame={slot.frame} marker={slot.marker} label={slot.label} />
              </button>
            ))}
          </div>
        </div>
        <div className="flex min-h-[172px] flex-col justify-center gap-3 border border-dashed border-white/15 bg-white/[0.02] px-5 py-4">
          <Button
            type="button"
            variant="outline"
            onClick={handleOpenCraftDrawer}
            className="h-9 rounded-[4px] border-[#373A41] bg-[#0C0E12] text-[0.875rem] font-semibold text-[#CECFD2] hover:bg-white/[0.03] hover:text-foreground"
          >
            Craft New Item
          </Button>
          <Button
            variant="outline"
            className="h-9 rounded-[4px] border-[#373A41] bg-[#0C0E12] text-[0.875rem] font-semibold text-[#CECFD2] hover:bg-white/[0.03] hover:text-foreground"
          >
            Inventory
          </Button>
        </div>
      </div>

      <GearDrawer
        open={isDrawerOpen}
        selectedSlot={selectedSlot}
        showAllCategories={showAllCategories}
        onClose={handleCloseDrawer}
      />
    </section>
  );
}
