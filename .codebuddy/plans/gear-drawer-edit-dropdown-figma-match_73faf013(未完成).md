---
name: gear-drawer-edit-dropdown-figma-match
overview: 为 GearDrawer 编辑态补齐与视觉稿一致的装备切换下拉菜单：支持固定搜索、当前项高亮、按品质分组展示，并同步完善 mock 数据与状态切换逻辑。
design:
  architecture:
    framework: react
    component: shadcn
  styleKeywords:
    - Dark Drawer
    - Cyberpunk Neon
    - High Contrast
    - Precision Motion
    - Premium Game Panel
  fontSystem:
    fontFamily: Noto Sans
    heading:
      size: 20px
      weight: 700
    subheading:
      size: 16px
      weight: 700
    body:
      size: 14px
      weight: 500
  colorSystem:
    primary:
      - "#FF6AFD"
      - "#FFC043"
      - "#FFE53B"
    background:
      - "#1B1C1D"
      - "#31343A"
      - "#000000"
    text:
      - "#FFFFFF"
      - "#8A8A8A"
      - "#757575"
    functional:
      - "#3F444D"
      - "#FFE444"
      - "#FF459F"
todos:
  - id: extend-edit-model
    content: 使用 [subagent:code-explorer] 扩展 build 类型与编辑态分组 mock 数据
    status: pending
  - id: build-switcher-dropdown
    content: 使用 [skill:shadcn] 新建 gear-item-switcher-dropdown 组件
    status: pending
    dependencies:
      - extend-edit-model
  - id: wire-gear-drawer
    content: 改造 gear-drawer.tsx 接入切换、搜索、高亮与状态回写
    status: pending
    dependencies:
      - extend-edit-model
      - build-switcher-dropdown
  - id: polish-figma-match
    content: 校准 343_1069 资源、文案、动效并完成交互自测
    status: pending
    dependencies:
      - wire-gear-drawer
---

## User Requirements

- 在 GearDrawer 的 Edit Item 面板中，将当前已选装备名称区域升级为可展开的切换下拉菜单，支持直接切换当前装备。
- 下拉菜单顶部需要固定搜索栏，默认高亮当前选中装备，并按设计稿中的品质层级分组展示。
- 分组与文案需严格遵循设计稿：Legendary 与 Craft 两级，名称顺序、颜色区分、选中态样式、勾选标记都要一致。
- Mock 数据需严格映射设计稿中的内容与结构关系，包括装备名称、等级、三列属性、图标资源与分组归属。
- 保持编辑态整体交互一致性，展开、切换、高亮、收起与状态过渡都应贴合视觉稿，优先复用现有组件体系。

## Product Overview

- 编辑态继续保持右侧深色抽屉布局，顶部为返回与标题，中部为装备摘要、统计条与词缀区块，底部为固定 Confirm 按钮。
- 装备摘要区需呈现 Base 副标题、品质色名称、等级与三列属性；名称区域表现为可点击选择器，展开后出现与触发器同视觉体系的悬浮菜单。
- 下拉层包含固定搜索栏、灰色分组标题、金色 Legendary 项、粉色 Craft 项，以及当前项的半透明高亮背景与右侧选中图标，整体视觉需与设计稿统一。

## Core Features

- 点击已选装备名称区域展开或收起 dropdown，并在选择后实时更新头部图标、名称、等级和属性。
- 在编辑态内通过固定搜索栏筛选装备，搜索时不影响已选状态与面板主流程。
- 按品质分组展示装备列表，默认高亮当前项，支持空结果展示与默认回退项。
- 保持 Base Affixes、Sequence、Pre-fix、Suffix 与 Confirm 区域布局稳定，仅增强编辑态的装备切换体验。

## Tech Stack Selection

- 现有前端栈：React 18、TypeScript 5、Vite 5
- 现有样式体系：Tailwind CSS
- 现有组件体系：shadcn/ui 封装的 Radix DropdownMenu、ScrollArea、Input、Accordion、Drawer
- 现有资源来源：`/Users/rockly/Documents/tld_fe/assets/CodeBubbyAssets/343_1069`
- 已确认约束：项目存在 `src/components/ui/dropdown-menu.tsx`、`input.tsx`、`scroll-area.tsx`，未发现 `command.tsx` 或 `popover.tsx`，因此应基于现有 DropdownMenu 体系完成编辑态切换器

## Implementation Approach

- 保持 `GearDrawer` 当前“列表态 -> 编辑态”双视图结构不变，仅对编辑态头部做局部增强，把现有名称容器替换为受控 dropdown 触发器。
- 数据层新增一套严格贴合设计稿的编辑态分组 mock，包含 Legendary/Craft 分组、固定顺序、精确文案、等级、三列 stats 与 `343_1069` 资源；进入编辑态时优先尝试从当前点击项解析到编辑态数据，无法匹配时回退到设计稿默认项，避免当前链路断裂。
- 交互层在 `DropdownMenuContent` 内组合“固定搜索头 + 可滚动分组列表”，选择后只更新编辑态当前装备，不切回列表态；搜索过滤为线性复杂度 O(n)，通过 `useMemo` 基于 query 和数据变化计算，避免重复遍历与不必要重渲染。
- 关键决策是复用现有 shadcn 原子组件，而不是引入新的基础组件模式；这样能最大限度贴合项目现有架构并降低后续维护成本。

## Implementation Notes

- 不改动共享 `src/components/ui/dropdown-menu.tsx` 的通用封装，优先在业务组件内部组合自定义布局，控制改动爆炸半径。
- 搜索输入框位于 dropdown 内时，需要采用受控 open 状态与焦点管理，避免点击输入框、滚动列表或选择分组标题时菜单被误关闭。
- 保留 `src/components/sections/gear-drawer.tsx` 现有 300ms 左右的列表/编辑态切换动画，仅补齐 dropdown 的展开、hover、选中高亮与空结果状态过渡。
- 头部装备展示应改为使用选中装备自身图标与设计稿色值，不再仅依赖 `selectedSlot.frame`；统计文案需精确对齐设计稿中的 `Critical strike rating` 等字段。
- 仅调整编辑态 dropdown 及其依赖的 type/mock 数据，`Base Affixes`、`Sequence`、`Pre-fix`、`Suffix` 的占位交互保持兼容，避免无关重构。

## Architecture Design

- `GearSelectPanel` 继续负责列表态分类筛选与选择，不承接编辑态 dropdown 的分组渲染。
- `GearDrawer` 负责抽屉开关、列表/编辑态切换、当前编辑装备状态、默认项解析以及头部摘要同步。
- 新增的编辑态 dropdown 子组件负责触发器、固定搜索栏、品质分组列表、当前项高亮、选中勾选和空结果展示。
- `mock-build-data.ts` 提供编辑态专用数据与资源映射，`build.ts` 提供对应类型，形成“数据定义 -> 组件渲染 -> 状态回写”的单向流。

## Directory Structure

整体上只改动 GearDrawer 编辑态与其数据模型，不触碰列表态面板结构和共享 UI 原子组件。

- [MODIFY] `/Users/rockly/Documents/tld_fe/src/types/build.ts`
- 用途：补充编辑态 dropdown 所需的数据类型。
- 功能：定义分组结构、编辑态装备实体、默认映射或解析结果。
- 要求：复用现有 `GearItemQuality` 与 `GearItemStat`，避免重复字段和命名分裂。

- [MODIFY] `/Users/rockly/Documents/tld_fe/src/lib/mock-build-data.ts`
- 用途：新增严格对齐设计稿的编辑态 mock 数据。
- 功能：补充 `343_1069` 资源 helper、Legendary/Craft 分组、默认选中项、精确 stats 文案与名称顺序。
- 要求：保留现有列表态 `gearSelectItems` 出口，避免影响 `GearSelectPanel` 的当前行为。

- [NEW] `/Users/rockly/Documents/tld_fe/src/components/sections/gear-item-switcher-dropdown.tsx`
- 用途：封装编辑态装备切换 dropdown。
- 功能：渲染头部触发器、固定搜索栏、分组列表、当前项高亮、勾选态与空结果。
- 要求：复用现有 `DropdownMenu`、`Input`、`ScrollArea`，并对齐设计稿尺寸、颜色、阴影与交互动效。

- [MODIFY] `/Users/rockly/Documents/tld_fe/src/components/sections/gear-drawer.tsx`
- 用途：将编辑态头部接入新的装备切换 dropdown。
- 功能：初始化编辑态选中项、同步头部图标与统计、接收 dropdown 回写，并保留返回与确认流程。
- 要求：保持列表态 TOC 逻辑、底部按钮和其他编辑区块稳定，避免引入其他 section 的联动回归。

## Key Code Structures

- 编辑态数据建议采用“分组 -> 装备项”的组织方式：分组包含展示标题与品质标识，装备项包含图标、名称、等级、头部副标题与 stats。
- `GearDrawer` 与 dropdown 子组件之间只传递当前选中项、搜索词、展开状态与选择回调，保持职责清晰、便于后续扩展更多品质或分组。

## Design Approach

- 采用深色科幻感的右侧编辑抽屉，整体以高对比、低饱和背景承托霓虹粉与亮金色信息层级。
- 面板自上而下分为五个视觉区块：标题返回栏、装备摘要与切换器、三列统计条、词缀编辑区、固定底部确认区。
- 装备切换器是本次核心视觉点：触发器保持 4px 圆角与半透明深色底，展开后弹出同宽浮层；顶部搜索栏固定，列表内容滚动，分组标题灰色弱化，品质项用金色与粉色形成强识别。
- 当前选中项使用半透明高亮底和右侧勾选标记，hover 与 focus 采用轻量颜色过渡，既保持高级感，也强化可点击反馈。
- 抽屉宽度延续当前紧凑编辑面板形式，在桌面场景下保持最大约 480px 的右侧悬浮编辑体验。

## Agent Extensions

### SubAgent

- **code-explorer**
- Purpose: 复核 GearDrawer 编辑态涉及的 type、mock、资源与调用链，确保改动范围完整且最小化。
- Expected outcome: 明确所有必要改动文件与依赖关系，避免遗漏 dropdown 初始化、默认映射或资源引用。

### Skill

- **shadcn**
- Purpose: 指导 `DropdownMenu`、`Input`、`ScrollArea` 的组合方式与样式实现，确保优先复用现有 shadcn 组件体系。
- Expected outcome: 在不引入新基础组件的前提下完成可搜索、可分组、可高亮的编辑态装备切换 dropdown。