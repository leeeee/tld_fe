---
name: gear-slot-drawer-mapping
overview: 基于现有 Table of content 分类组件重构 Gear slot 与 Drawer 联动，通过按 Slot 过滤现有分类项实现准确匹配、隐藏无关内容，并同步 tooltip 文案。
todos:
  - id: audit-slot-mapping
    content: 使用[subagent:code-explorer]核对槽位、分类树与物品映射
    status: completed
  - id: normalize-gear-data
    content: 统一build.ts与mock-build-data.ts的槽位命名和分类元数据
    status: completed
    dependencies:
      - audit-slot-mapping
  - id: filter-existing-toc
    content: 改造gear-select-panel.tsx复用现有TOC并按Slot过滤
    status: completed
    dependencies:
      - normalize-gear-data
  - id: wire-slot-drawer
    content: 使用[skill:shadcn]更新gear-drawer.tsx默认分类、搜索与兜底
    status: completed
    dependencies:
      - normalize-gear-data
      - filter-existing-toc
  - id: sync-tooltip-and-verify
    content: 同步gear-section.tsx和icon-slot.tsx的tooltip并验证全部Slot
    status: completed
    dependencies:
      - wire-slot-drawer
---

## User Requirements

### User Requirements

- 需要按正确的身体部位名称重新整理装备槽位与物品分类，让每个 Slot 都只对应自己的部位内容。
- 点击不同 Slot 区域时，应自动打开与该 Slot 匹配的 Drawer 抽屉，并默认定位到该部位的相关分类。
- 不新增新的分类树组件，继续复用现有抽屉内的目录结构，只对其增加按 Slot 过滤能力，自动隐藏无关分类项。
- 每个 Slot 的 tooltip 文案需与新的部位命名保持同步，避免名称与分类不一致。
- 需要保留安全兜底，避免出现空分类、空列表后无法继续操作的情况。

### Product Overview

- Gear 区域继续保持槽位网格加右侧抽屉的结构，用户从不同装备位进入时，抽屉内容会自动切换到该部位的上下文。
- 抽屉左侧目录继续沿用现有层级样式，但只展示当前 Slot 相关的分类；右侧列表和编辑态下拉也同步限制为对应部位内容。
- 槽位悬浮提示保持现有交互形式，仅同步为新的身体部位命名，使界面文案更准确统一。

### Core Features

- 点击任意 Slot 自动打开对应 GearDrawer，并选中该部位的默认分类。
- 复用现有目录组件，按当前 Slot 过滤分类树与物品列表，隐藏不相关内容。
- 搜索、列表态、编辑态下拉三处数据口径保持一致，避免跨部位混入。
- tooltip 与槽位命名同步更新，并保留无结果时的安全回退显示。

## Tech Stack Selection

- 前端框架：React 18.3.1
- 语言：TypeScript 5.6.3
- 构建工具：Vite 5.4.10
- 样式体系：Tailwind CSS 3.4.17
- 现有组件体系：shadcn/ui + Radix（Drawer、DropdownMenu、ScrollArea、Input、Tooltip）
- 抽屉基础实现：vaul
- 数据来源：`/Users/rockly/Documents/tld_fe/src/lib/mock-build-data.ts` 本地 mock

## Implementation Approach

- 保持现有 `selectedSlot -> GearDrawer open` 的受控架构不变，只重构“槽位命名、默认分类、可见分类、可见物品”的数据映射。
- 以数据驱动方式补齐 Slot 与身体部位的关联：为每个 Slot 定义统一命名、默认分类、允许显示的分类范围，再让 Drawer 根据当前 Slot 计算出过滤后的目录与物品列表。
- 复用现有 `GearSelectPanel`，不新增分类树组件；将它从“直接读取全量分类树”改为“接收外部传入的筛选后分类数据”，从而实现自动隐藏无关分类。
- `GearDrawer` 中的列表态、编辑态 dropdown、搜索结果共用同一套 Slot 过滤结果，避免不同区域出现分类口径不一致。
- 复杂度控制在线性范围内：分类过滤约为 O(g+c)，物品过滤约为 O(n)。通过 `useMemo` 预计算可见分类集合、父子映射和过滤结果，减少重复遍历与无效重渲染。

## Implementation Notes

- 现状中 `gearSlots[].label` 已直接作为 tooltip 文案来源；若无需展示不同文案，优先保持单一来源，避免 label 与 tooltip 分裂。
- 当前 `GearSelectPanel` 直接引用全量 `gearSelectCategoryTree`；为实现 Slot 过滤，需要改为由 `GearDrawer` 注入筛选后的分类数据，这是本次复用现有 TOC 的关键。
- 当前 `chest / gloves / boots` 默认映射到 `all`，是分类不准确的主要来源；需要在 mock 数据中补齐对应部位分类及默认落点。
- 需要保证兜底：当默认分类不可见、分类无物品或搜索结果为空时，自动回退到首个可见分类或 `all`，避免死链。
- 不改动现有 Drawer、Tooltip、DropdownMenu 的通用封装，避免扩大影响面；仅在业务组件与 mock 数据层完成联动。

## Architecture Design

- `mock-build-data.ts` 负责维护：槽位定义、身体部位命名、分类树、Slot 到默认分类映射、Slot 可见分类范围、物品分类归属。
- `GearSection` 继续作为 Slot 点击入口，仅负责把当前 `selectedSlot` 传入 `GearDrawer`。
- `GearDrawer` 负责根据 `selectedSlot` 计算当前 Slot 的可见目录、默认分类、可见物品，并将筛选后的结果传给 `GearSelectPanel`。
- `GearSelectPanel` 继续负责目录树、搜索框、物品列表的渲染，但不再内置固定全量分类树，而是消费传入的数据。
- `IconSlot` 继续负责槽位视觉和 tooltip 渲染，确保命名更新后提示同步生效。

## Directory Structure

### Directory Structure Summary

本次改动集中在 gear 数据模型、抽屉分类过滤链路与 tooltip 文案同步，不新增新的分类树组件。

- `/Users/rockly/Documents/tld_fe/src/types/build.ts`  # [MODIFY] Gear 类型定义。补充 Slot 过滤所需的分类映射元数据与 `GearSelectPanel` 需要消费的分类结构，要求保持现有命名风格并避免重复字段。
- `/Users/rockly/Documents/tld_fe/src/lib/mock-build-data.ts`  # [MODIFY] Gear mock 数据源。统一槽位身体部位名称，补齐 `chest/gloves/boots` 等默认分类与可见分类范围，并校正物品归属与 tooltip 单一文案来源。
- `/Users/rockly/Documents/tld_fe/src/components/sections/gear-select-panel.tsx`  # [MODIFY] 现有 TOC 与列表组件。改为接收筛选后的分类树/可见分类数据，继续渲染当前目录结构并自动隐藏无关项。
- `/Users/rockly/Documents/tld_fe/src/components/sections/gear-drawer.tsx`  # [MODIFY] 抽屉业务核心。根据 `selectedSlot` 计算默认分类、可见目录、搜索结果和编辑态下拉结果，并保留现有列表态/编辑态切换。
- `/Users/rockly/Documents/tld_fe/src/components/sections/gear-section.tsx`  # [MODIFY] Gear 槽位点击入口。保持 Drawer 受控打开方式，并在 `IconSlot` 入参变更时同步传递更新后的槽位文案。
- `/Users/rockly/Documents/tld_fe/src/components/shared/icon-slot.tsx`  # [MODIFY] 槽位展示与 tooltip。继续使用现有 Tooltip 结构，同步新的身体部位名称或独立 tooltip 字段，保证提示与分类一致。

## Agent Extensions

### SubAgent

- **code-explorer**
- Purpose: 复核 Slot、分类树、物品列表、tooltip 之间的依赖链路与回归点
- Expected outcome: 明确最小改动范围，避免遗漏 `GearDrawer`、`GearSelectPanel`、`IconSlot` 的联动调整

### Skill

- **shadcn**
- Purpose: 指导复用现有 shadcn/Radix 组合方式，确保 Drawer、ScrollArea、Input、Tooltip 的交互保持一致
- Expected outcome: 在不新增分类树组件的前提下完成按 Slot 过滤的抽屉联动，并维持现有 UI 结构稳定