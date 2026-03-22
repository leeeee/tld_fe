export interface NavItem {
  id: string;
  icons: string[];
  label: string;
  active?: boolean;
}

export interface HeroTraitStage {
  level: string;
  icon: string;
  relic?: string;
  muted?: boolean;
}

export interface SkillPlaceholder {
  icon: string;
  title: string;
  subtitle: string;
  slotCount: number;
}

export interface SupportGroup {
  id: string;
  icon: string;
  slotCount: number;
}

export type GearSlotId =
  | "weapon-main"
  | "weapon-off"
  | "helmet"
  | "chest"
  | "amulet"
  | "gloves"
  | "belt"
  | "ring-left"
  | "ring-right"
  | "boots";

export interface GearSlot {
  id: GearSlotId;
  label: string;
  frame: string;
  marker: string;
  tall?: boolean;
}

export type GearItemQuality = "legendary" | "craft";

export interface GearItemStat {
  value: string;
  label: string;
}

export interface GearTendingItem {
  id: string;
  label: string;
  quality: GearItemQuality;
}

export interface GearCategoryLeaf {
  id: string;
  label: string;
}

export interface GearCategoryGroup {
  id: string;
  label: string;
  children: GearCategoryLeaf[];
}

export interface GearCategoryTree {
  all: GearCategoryLeaf;
  groups: GearCategoryGroup[];
}

export interface GearSlotCategoryConfig {
  defaultCategoryId: string;
  visibleCategoryIds: string[];
}

export interface GearSelectItem {
  id: string;
  name: string;
  icon: string;
  categoryId: string;
  quality: GearItemQuality;
  type: string;
  level: number;
  stats: GearItemStat[];
}

export interface TalentRow {
  id: string;
  nodes: string[];
}

export interface PactRow {
  id: string;
  icon: string;
  text: string;
}

export interface StatRowData {
  label: string;
  value: string;
}

export interface StatGroup {
  title: string;
  rows: StatRowData[];
}
