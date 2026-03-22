---
name: gear-slot-drawer-mapping
overview: 重构 Gear slot 的身体部位分类与 Drawer 关联逻辑，确保不同 Slot 点击后打开对应类别的抽屉，并同步更新每个 slot 的 tooltip 文案。
todos:
  - id: audit-slot-mapping
    content: 使用[subagent:code-explorer]复核槽位命名、分类树与 Drawer 依赖
    status: pending
  - id: normalize-gear-data
    content: 更新 build.ts 与 mock-build-data.ts 的槽位分类和映射
    status: pending
    dependencies:
      - audit-slot-mapping
  - id: sync-slot-tooltip
    content: 调整 gear-section.tsx 与 icon-slot.tsx，同步 tooltip 和槽位文案
    status: pending
    dependencies:
      - normalize-gear-data
  - id: wire-drawer-category
    content: 使用[skill:shadcn]更新 gear-drawer.tsx 与 gear-select-panel.tsx 默认分类联动
    status: pending
    dependencies:
      - normalize-gear-data
  - id: verify-slot-behavior
    content: 验证全部 Slot 打开结果、兜底逻辑与 lint
    status: pending
    dependencies:
      - sync-slot-tooltip
      - wire-drawer-category
---

## User Requirements

### User Requirements

- 按正确的身体部位/装备位名称重新整理 Gear 物品分类，并让每个 Slot 与对应的装备类别准确关联。
- 用户点击不同 Slot 时，需自动打开与该 Slot 匹配的 Drawer 内容，而不是落入不精确或通用分类。
- 所有 Slot 的 tooltip 文案需同步调整，与新的槽位命名保持一致。
- 分类逻辑要覆盖当前缺失映射的槽位，保证每个 Slot 都能正确触发对应 Drawer 展示，并在无精确匹配时保留安全兜底。

### Product Overview

- Gear 区域会基于用户点击的装备槽位，直接联动到对应的装备抽屉分类。
- 抽屉内的分类树、物品列表与当前槽位保持一致，避免出现错误部位或无关物品。
- 悬浮提示文案与槽位名称统一后，界面识别更清晰，交互路径更顺畅。

### Core Features

- 槽位名称与 tooltip 同步修正
- Slot 点击后自动匹配对应 Drawer 分类
- 补齐 chest、gloves、boots 等缺失槽位映射
- 物品 mock 数据按正确部位重新归类并联动展示

## Tech Stack Selection

- 前端框架：React 18 + TypeScript（已由 `package.json` 验证）
- 构建工具：Vite 5
- 样式方案：Tailwind CSS
- UI 基础：shadcn/ui + Radix（已存在 `drawer`、`tooltip`、`dropdown-menu`、`scroll-area`）

## Implementation Approach

- 复用现有链路：`GearSection` 设置 `selectedSlot`，`GearDrawer` 在 `useEffect` 中通过 `gearSelectSlotCategoryMap` 决定默认分类。这条链路已经存在，改造重点应放在“槽位命名标准化 + 分类树补齐 + 映射准确化”，而不是重做交互架构。
- 数据层优先基于现有 `categoryId` 与 `gearSelectSlotCategoryMap` 完成匹配；若现有 `categoryId` 无法稳定表达槽位归属，再在 `src/types/build.ts` 中为槽位或物品补充最小必要的可选元数据，避免过度设计。
- 性能上继续保持本地 mock 数据的单次过滤模式；分类匹配与列表筛选仍是 O(n)，数据量很小，重点是避免在多个组件里重复维护命名和映射来源。

## Implementation Notes

- `IconSlot` 当前只消费 `label` 作为 tooltip/alt 文案，因此槽位命名应保持单一来源，避免再引入第二套 tooltip 文案常量。
- `GearDrawer` 当前已对 `selectedSlot` 做受控打开，改造时需保留现有打开/关闭行为与编辑态切换，避免影响已完成的 drawer/dropdown 交互。
- `gearSelectSlotCategoryMap` 目前对 `chest`、`gloves`、`boots` 回退到 `all`，这是本次修复重点；同时保留 `all` 兜底，降低异常数据导致的空状态风险。
- `GearSelectPanel` 使用 `gearSelectCategoryTree` 渲染分类树，因此分类结构调整后要同步检查默认展开组与选中高亮逻辑，避免出现死链或空节点。

## Architecture Design

- 数据源集中在 `src/lib/mock-build-data.ts`：
- `gearSlots`：定义槽位展示文案与资源
- `gearSelectCategoryTree`：定义 Drawer 分类树
- `gearSelectSlotCategoryMap`：定义槽位到默认分类的映射
- `gearSelectItems`：定义物品归属分类
- 交互链路：
- `GearSection` 点击 Slot
- `selectedSlot` 传入 `GearDrawer`
- `GearDrawer` 根据槽位映射设置默认分类并筛选物品
- `GearSelectPanel` 渲染分类树和物品列表
- `IconSlot` 展示同步后的 tooltip 文案
- 方案保持现有分层，不引入新的状态管理或新的 UI 模式。

## Directory Structure

## Directory Structure Summary

本次改动基于现有 Gear 数据和 Drawer 联动链路进行修正，不新增复杂模块，重点是统一槽位命名、补齐分类树与映射、同步 tooltip 与 Drawer 行为。

```text
/Users/rockly/Documents/tld_fe/
├── src/
│   ├── types/
│   │   └── build.ts
│   │      # [MODIFY] Gear 相关类型定义。按实际需要补充最小必要的槽位/分类元数据，保证 mock 数据、Drawer 过滤和组件 props 类型一致。
│   ├── lib/
│   │   └── mock-build-data.ts
│   │      # [MODIFY] Gear 槽位名称、分类树、默认展开组、槽位到分类映射、物品分类归属的核心数据源。需修正身体部位命名并补齐 chest/gloves/boots 等映射。
│   └── components/
│       ├── sections/
│       │   ├── gear-section.tsx
│       │   │  # [MODIFY] Gear slot 点击入口。保持 `selectedSlot` 受控逻辑不变，确保点击任意槽位后传入的是修正后的槽位数据。
│       │   ├── gear-drawer.tsx
│       │   │  # [MODIFY] Drawer 默认分类联动逻辑。基于修正后的槽位映射自动打开匹配类别，并保留 `all` 安全兜底。
│       │   └── gear-select-panel.tsx
│       │      # [MODIFY] 分类树与物品列表展示。同步新的分类文案、层级和选中态，确保与 `gearSelectCategoryTree` 一致。
│       └── shared/
│           └── icon-slot.tsx
│              # [MODIFY] Slot tooltip 展示组件。继续使用单一文案来源显示更新后的槽位名称，避免 tooltip 与数据源不一致。
```

## Agent Extensions

### SubAgent

- **code-explorer**
- Purpose: 复核 Gear 槽位、分类树、tooltip、Drawer 默认分类链路的所有依赖点，避免遗漏调用方。
- Expected outcome: 明确所有受影响文件与字段，确保重分类改动范围完整且可控。

### Skill

- **shadcn**
- Purpose: 在调整 Drawer、Tooltip 等现有 UI 行为时，保持项目当前 shadcn/Radix 用法一致。
- Expected outcome: 不引入新的 UI 基础模式，交互与样式延续现有组件约定。