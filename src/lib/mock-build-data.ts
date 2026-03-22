import { figmaAssets } from "@/lib/figma-assets";
import {
  type GearCategoryTree,
  type GearSelectItem,
  type GearSlot,
  type GearSlotCategoryConfig,
  type GearSlotId,
  type GearTendingItem,
  type HeroTraitStage,
  type NavItem,
  type PactRow,
  type SkillPlaceholder,
  type StatGroup,
  type SupportGroup,
  type TalentRow,
} from "@/types/build";

const gearSelectAsset = (file: string) =>
  new URL(`../../assets/CodeBubbyAssets/345_752/${file}`, import.meta.url).href;

export const navItems: NavItem[] = [
  { id: "home", icons: figmaAssets.nav.home, label: "Home", active: true },
  { id: "settings", icons: figmaAssets.nav.settings, label: "Settings" },
  { id: "planner", icons: figmaAssets.nav.planner, label: "Planner" },
  { id: "codex", icons: figmaAssets.nav.codex, label: "Codex" },
  { id: "bookmark", icons: figmaAssets.nav.bookmark, label: "Bookmark" },
  { id: "stats", icons: figmaAssets.nav.stats, label: "Stats" },
];

export const heroTraitStages: HeroTraitStage[] = [
  { level: "Lv.1", icon: figmaAssets.hero.stages[0] },
  { level: "Lv.45", icon: figmaAssets.hero.stages[1], relic: figmaAssets.hero.relics[1] },
  { level: "Lv.60", icon: figmaAssets.hero.stages[2], relic: figmaAssets.hero.relics[2] },
  { level: "Lv.75", icon: figmaAssets.hero.stages[3], relic: figmaAssets.hero.relics[3], muted: true },
];

export const featuredSkill: SkillPlaceholder = {
  icon: figmaAssets.skill.primary,
  title: "Select a skill",
  subtitle: "Core Skill",
  slotCount: 5,
};

export const supportGroups: SupportGroup[] = figmaAssets.skill.supports.map((icon, index) => ({
  id: `support-${index + 1}`,
  icon,
  slotCount: 5,
}));

export const gearSlots: GearSlot[] = [
  { id: "weapon-main", label: "Main Hand Weapon", frame: figmaAssets.gear.frames[0], marker: figmaAssets.gear.markers[0], tall: true },
  { id: "weapon-off", label: "Off Hand", frame: figmaAssets.gear.frames[1], marker: figmaAssets.gear.markers[1], tall: true },
  { id: "helmet", label: "Helmet", frame: figmaAssets.gear.frames[2], marker: figmaAssets.gear.markers[2] },
  { id: "chest", label: "Chest Armor", frame: figmaAssets.gear.frames[3], marker: figmaAssets.gear.markers[3] },
  { id: "amulet", label: "Amulet", frame: figmaAssets.gear.frames[4], marker: figmaAssets.gear.markers[4] },
  { id: "gloves", label: "Gloves", frame: figmaAssets.gear.frames[5], marker: figmaAssets.gear.markers[5] },
  { id: "belt", label: "Belt", frame: figmaAssets.gear.frames[6], marker: figmaAssets.gear.markers[6] },
  { id: "ring-left", label: "Ring", frame: figmaAssets.gear.frames[7], marker: figmaAssets.gear.markers[7] },
  { id: "ring-right", label: "Spirit Ring", frame: figmaAssets.gear.frames[8], marker: figmaAssets.gear.markers[8] },
  { id: "boots", label: "Boots", frame: figmaAssets.gear.frames[9], marker: figmaAssets.gear.markers[9] },
];

export const gearSelectTendingItems: GearTendingItem[] = [
  { id: "tending-1", label: "Solid River", quality: "legendary" },
  { id: "tending-2", label: "Legendary Item", quality: "legendary" },
  { id: "tending-3", label: "Legendary Item", quality: "legendary" },
  { id: "tending-4", label: "Legendary Item", quality: "legendary" },
  { id: "tending-5", label: "Craft Item", quality: "craft" },
  { id: "tending-6", label: "Craft Item", quality: "craft" },
  { id: "tending-7", label: "Craft Item", quality: "craft" },
];

export const gearSelectCategoryTree: GearCategoryTree = {
  all: { id: "all", label: "All" },
  groups: [
    {
      id: "helmet",
      label: "Helmet",
      children: [
        { id: "helmet-str", label: "STR Helmet" },
        { id: "helmet-dex", label: "DEX Helmet" },
        { id: "helmet-int", label: "INT Helmet" },
      ],
    },
    {
      id: "armor",
      label: "Armor",
      children: [
        { id: "chest-armor", label: "Chest Armor" },
        { id: "gloves", label: "Gloves" },
        { id: "boots", label: "Boots" },
      ],
    },
    {
      id: "weapon-main",
      label: "Main Hand Weapon",
      children: [
        { id: "weapon-claw", label: "Claw" },
        { id: "weapon-dagger", label: "Dagger" },
        { id: "weapon-one-handed-sword", label: "One-Handed Sword" },
        { id: "weapon-one-handed-hammer", label: "One-Handed Hammer" },
        { id: "weapon-wand", label: "Wand" },
        { id: "weapon-rod", label: "Rod" },
        { id: "weapon-scepter", label: "Scepter" },
        { id: "weapon-cane", label: "Cane" },
        { id: "weapon-pistol", label: "Pistol" },
        { id: "weapon-two-handed-sword", label: "Two-Handed Sword" },
        { id: "weapon-two-handed-hammer", label: "Two-Handed Hammer" },
        { id: "weapon-two-handed-axe", label: "Two-Handed Axe" },
        { id: "weapon-tin-staff", label: "Tin Staff" },
        { id: "weapon-cudgel", label: "Cudgel" },
        { id: "weapon-bow", label: "Bow" },
        { id: "weapon-crossbow", label: "Crossbow" },
        { id: "weapon-musket", label: "Musket" },
        { id: "weapon-fire-cannon", label: "Fire Cannon" },
      ],
    },
    {
      id: "weapon-off",
      label: "Off Hand",
      children: [
        { id: "off-hand-shield", label: "Shield" },
        { id: "off-hand-focus", label: "Focus" },
        { id: "off-hand-tome", label: "Tome" },
      ],
    },
    {
      id: "accessory",
      label: "Accessory",
      children: [
        { id: "trinket-necklace", label: "Amulet" },
        { id: "trinket-belt", label: "Belt" },
        { id: "trinket-ring", label: "Ring" },
        { id: "trinket-spirit-ring", label: "Spirit Ring" },
      ],
    },
  ],
};

export const gearSelectDefaultExpandedGroups = ["helmet", "armor", "weapon-main", "weapon-off", "accessory"] as const;

export const gearSelectSlotConfigs: Record<GearSlotId, GearSlotCategoryConfig> = {
  "weapon-main": {
    defaultCategoryId: "weapon-one-handed-hammer",
    visibleCategoryIds: [
      "weapon-claw",
      "weapon-dagger",
      "weapon-one-handed-sword",
      "weapon-one-handed-hammer",
      "weapon-wand",
      "weapon-rod",
      "weapon-scepter",
      "weapon-cane",
      "weapon-pistol",
      "weapon-two-handed-sword",
      "weapon-two-handed-hammer",
      "weapon-two-handed-axe",
      "weapon-tin-staff",
      "weapon-cudgel",
      "weapon-bow",
      "weapon-crossbow",
      "weapon-musket",
      "weapon-fire-cannon",
    ],
  },
  "weapon-off": {
    defaultCategoryId: "off-hand-shield",
    visibleCategoryIds: ["off-hand-shield", "off-hand-focus", "off-hand-tome"],
  },
  helmet: {
    defaultCategoryId: "helmet-str",
    visibleCategoryIds: ["helmet-str", "helmet-dex", "helmet-int"],
  },
  chest: {
    defaultCategoryId: "chest-armor",
    visibleCategoryIds: ["chest-armor"],
  },
  amulet: {
    defaultCategoryId: "trinket-necklace",
    visibleCategoryIds: ["trinket-necklace"],
  },
  gloves: {
    defaultCategoryId: "gloves",
    visibleCategoryIds: ["gloves"],
  },
  belt: {
    defaultCategoryId: "trinket-belt",
    visibleCategoryIds: ["trinket-belt"],
  },
  "ring-left": {
    defaultCategoryId: "trinket-ring",
    visibleCategoryIds: ["trinket-ring"],
  },
  "ring-right": {
    defaultCategoryId: "trinket-spirit-ring",
    visibleCategoryIds: ["trinket-spirit-ring"],
  },
  boots: {
    defaultCategoryId: "boots",
    visibleCategoryIds: ["boots"],
  },
};

export const gearSelectSlotCategoryMap = Object.fromEntries(
  Object.entries(gearSelectSlotConfigs).map(([slotId, config]) => [slotId, config.defaultCategoryId])
) as Record<GearSlotId, string>;

const legendaryStats = [
  { value: "178", label: "Physical DMG" },
  { value: "820", label: "Critical strike rating" },
  { value: "2.04", label: "Attack speed" },
];

const craftStats = [
  { value: "+58", label: "Max life" },
  { value: "+24%", label: "Elemental res" },
  { value: "+18", label: "Dexterity" },
];

const createGearSelectItem = (
  id: string,
  iconFile: string,
  categoryId: string,
  quality: GearSelectItem["quality"],
  level: number,
  nameOverride?: string,
  statsOverride?: { value: string; label: string }[]
): GearSelectItem => ({
  id,
  name: nameOverride || (quality === "legendary" ? "Legendary Item" : "Craft Item"),
  icon: gearSelectAsset(iconFile),
  categoryId,
  quality,
  type: nameOverride || (quality === "legendary" ? "Legendary Item" : "Craft Item"),
  level,
  stats: statsOverride || (quality === "legendary" ? legendaryStats : craftStats),
});

export const gearSelectItems: GearSelectItem[] = [
  createGearSelectItem("helmet-legendary-1", "7.svg", "helmet-str", "legendary", 100, "Helm of the Iron Saint"),
  createGearSelectItem("helmet-legendary-2", "8.svg", "helmet-dex", "legendary", 100, "Ghostrunner Hood"),
  createGearSelectItem("helmet-craft-1", "9.svg", "helmet-int", "craft", 95, "Astral Veil Circlet"),
  createGearSelectItem("chest-legendary-1", "10.svg", "chest-armor", "legendary", 100, "Adamant Cuirass"),
  createGearSelectItem("chest-craft-1", "11.svg", "chest-armor", "craft", 95, "Bloodwoven Brigandine"),
  createGearSelectItem("gloves-legendary-1", "12.svg", "gloves", "legendary", 100, "Nightweave Grips"),
  createGearSelectItem("gloves-craft-1", "13.svg", "gloves", "craft", 95, "Riftbound Gauntlets"),
  createGearSelectItem("boots-legendary-1", "14.svg", "boots", "legendary", 100, "Stormstride Sabatons"),
  createGearSelectItem("boots-craft-1", "15.svg", "boots", "craft", 95, "Voidstep Boots"),
  createGearSelectItem("weapon-legendary-1", "10.svg", "weapon-claw", "legendary", 100, "Razor Hymn"),
  createGearSelectItem("weapon-legendary-2", "11.svg", "weapon-dagger", "legendary", 100, "Silent Thorn"),
  createGearSelectItem("weapon-legendary-3", "12.svg", "weapon-one-handed-sword", "legendary", 100, "Kingsfall Edge"),
  createGearSelectItem("weapon-legendary-4", "13.svg", "weapon-wand", "legendary", 100, "炎誓"),
  createGearSelectItem("weapon-legendary-5", "14.svg", "weapon-wand", "legendary", 100, "智者千虑"),
  createGearSelectItem("weapon-legendary-6", "15.svg", "weapon-wand", "legendary", 100, "雷光绝影之怒"),
  createGearSelectItem("weapon-legendary-7", "16.svg", "weapon-wand", "legendary", 100, "凌汛"),
  createGearSelectItem("weapon-craft-1", "15.svg", "weapon-one-handed-hammer", "craft", 100, "War Ender's Boomstick-Priceless", legendaryStats),
  createGearSelectItem("weapon-craft-2", "16.svg", "weapon-wand", "craft", 95, "Hollowflare Wand"),
  createGearSelectItem("weapon-craft-16", "17.svg", "weapon-wand", "craft", 95, "无首学者法杖"),
  createGearSelectItem("weapon-craft-17", "18.svg", "weapon-wand", "craft", 95, "夺心者法杖"),
  createGearSelectItem("weapon-craft-18", "19.svg", "weapon-wand", "craft", 95, "失心者法杖"),
  createGearSelectItem("weapon-craft-3", "17.svg", "weapon-rod", "craft", 95, "Oracle Rod"),
  createGearSelectItem("weapon-craft-4", "18.svg", "weapon-scepter", "craft", 95, "Crownbreaker Scepter"),
  createGearSelectItem("weapon-craft-5", "19.svg", "weapon-cane", "craft", 95, "Duskmire Cane"),
  createGearSelectItem("weapon-craft-6", "20.svg", "weapon-pistol", "craft", 95, "Blackpowder Verdict"),
  createGearSelectItem("weapon-craft-7", "21.svg", "weapon-two-handed-sword", "craft", 95, "Ashen Oathblade"),
  createGearSelectItem("weapon-craft-8", "22.svg", "weapon-two-handed-hammer", "craft", 95, "Earthshaker Maul"),
  createGearSelectItem("weapon-craft-9", "23.svg", "weapon-two-handed-axe", "craft", 95, "Gravetide Cleaver"),
  createGearSelectItem("weapon-craft-10", "24.svg", "weapon-tin-staff", "craft", 95, "Silverbranch Staff"),
  createGearSelectItem("weapon-craft-11", "25.svg", "weapon-cudgel", "craft", 95, "Pilgrim's Cudgel"),
  createGearSelectItem("weapon-craft-12", "4.svg", "weapon-bow", "craft", 95, "Skypiercer Bow"),
  createGearSelectItem("weapon-craft-13", "5.svg", "weapon-crossbow", "craft", 95, "Huntsman Crossbow"),
  createGearSelectItem("weapon-craft-14", "6.svg", "weapon-musket", "craft", 95, "Powdertrail Musket"),
  createGearSelectItem("weapon-craft-15", "3.svg", "weapon-fire-cannon", "craft", 95, "Emberwake Cannon"),
  createGearSelectItem("offhand-legendary-1", "2.svg", "off-hand-shield", "legendary", 100, "Bulwark of Echoes"),
  createGearSelectItem("offhand-craft-1", "3.svg", "off-hand-focus", "craft", 95, "Starseer Focus"),
  createGearSelectItem("offhand-craft-2", "4.svg", "off-hand-tome", "craft", 95, "Ashen Tome"),
  createGearSelectItem("amulet-legendary-1", "13.svg", "trinket-necklace", "legendary", 100, "Sunfire Amulet"),
  createGearSelectItem("amulet-craft-1", "14.svg", "trinket-necklace", "craft", 95, "Sealed Moon Pendant"),
  createGearSelectItem("belt-legendary-1", "2.svg", "trinket-belt", "legendary", 100, "Titan Belt"),
  createGearSelectItem("belt-craft-1", "3.svg", "trinket-belt", "craft", 95, "Chain of Resolve"),
  createGearSelectItem("ring-legendary-1", "14.svg", "trinket-ring", "legendary", 100, "Auric Ring"),
  createGearSelectItem("ring-craft-1", "15.svg", "trinket-ring", "craft", 95, "Copper Signet"),
  createGearSelectItem("spirit-ring-legendary-1", "16.svg", "trinket-spirit-ring", "legendary", 100, "Soulbind Ring"),
  createGearSelectItem("spirit-ring-craft-1", "17.svg", "trinket-spirit-ring", "craft", 95, "Wisp Loop"),
];

export const talentRows: TalentRow[] = [
  { id: "talent-a", nodes: [figmaAssets.talent[0], figmaAssets.talent[1], figmaAssets.talent[2]] },
  { id: "talent-b", nodes: [figmaAssets.talent[3], figmaAssets.talent[4]] },
  { id: "talent-c", nodes: [figmaAssets.talent[5], figmaAssets.talent[6]] },
  { id: "talent-d", nodes: [figmaAssets.talent[7], figmaAssets.talent[8]] },
];

export const divinityNodes = figmaAssets.divinity;

export const divinityGrid = [
  [0, 0, 1, 1, 0, 0],
  [0, 1, 1, 1, 1, 0],
  [1, 1, 1, 1, 1, 1],
  [1, 1, 1, 1, 1, 1],
  [0, 1, 1, 1, 1, 0],
  [0, 0, 1, 1, 0, 0],
] as const;

export const pactRows: PactRow[] = [
  { id: "pact-a", icon: figmaAssets.pact[0], text: "Select a pactspirit..." },
  { id: "pact-b", icon: figmaAssets.pact[1], text: "Select a pactspirit..." },
  { id: "pact-c", icon: figmaAssets.pact[2], text: "Select a pactspirit..." },
];

export const statGroups: StatGroup[] = [
  {
    title: "基础",
    rows: [
      { label: "力量", value: "3" },
      { label: "敏捷", value: "99" },
      { label: "智慧", value: "0" },
      { label: "生命", value: "100" },
      { label: "魔力", value: "520" },
      { label: "护盾", value: "9999/9999" },
      { label: "能量", value: "435/501" },
    ],
  },
  {
    title: "抗性",
    rows: [
      { label: "火焰抗性", value: "65% (136%)" },
      { label: "冰冷抗性", value: "65%" },
      { label: "闪电抗性", value: "65%" },
      { label: "腐蚀抗性", value: "-33%" },
    ],
  },
  {
    title: "伤害",
    rows: [
      { label: "伤害加成", value: "530%" },
      { label: "冰冷伤害加成", value: "119%" },
      { label: "火焰伤害加成", value: "92%" },
      { label: "闪电伤害加成", value: "92%" },
      { label: "魔力", value: "520" },
      { label: "护盾", value: "0" },
      { label: "能量", value: "435/501" },
    ],
  },
];
