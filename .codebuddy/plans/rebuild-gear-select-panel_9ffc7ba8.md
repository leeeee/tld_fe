---
name: rebuild-gear-select-panel
overview: 重新实现装备选择面板的列表态，严格对照 Figma 设计稿，将当前单栏列表改为左侧分类导航 + 右侧装备列表的双栏结构，并补齐分类切换与筛选交互。
design:
  architecture:
    framework: react
    component: shadcn
  styleKeywords:
    - Dark Game UI
    - Precision Panel
    - Split Layout
    - High Contrast Typography
    - Compact Inventory List
  fontSystem:
    fontFamily: Noto Sans
    heading:
      size: 20px
      weight: 700
    subheading:
      size: 12px
      weight: 500
    body:
      size: 14px
      weight: 400
  colorSystem:
    primary:
      - "#FFC043"
      - "#FF6AFD"
      - "#FFFFFF"
    background:
      - "#1B1C1D"
      - "#121315"
      - "#000000"
    text:
      - "#FFFFFF"
      - "#E2E2E2"
      - "#757575"
    functional:
      - "#333333"
      - "#4F4F4F"
      - "#FFE444"
      - "#2E90FA"
todos:
  - id: audit-scope
    content: 使用[subagent:code-explorer]核对Gear Drawer改造边界
    status: completed
  - id: extract-figma-spec
    content: 使用[mcp:Figma]校准345_752尺寸配色与资源映射
    status: completed
    dependencies:
      - audit-scope
  - id: model-selection-data
    content: 扩展build.ts和mock-build-data.ts的分类树与装备数据
    status: completed
    dependencies:
      - audit-scope
      - extract-figma-spec
  - id: build-select-panel
    content: 使用[skill:shadcn]新增gear-select-panel.tsx实现双栏联动
    status: completed
    dependencies:
      - model-selection-data
      - extract-figma-spec
  - id: integrate-drawer-state
    content: 回接gear-drawer.tsx并保留编辑态动画与关闭交互
    status: completed
    dependencies:
      - build-select-panel
  - id: verify-ux
    content: 校验搜索筛选、响应式、焦点和空状态表现
    status: completed
    dependencies:
      - integrate-drawer-state
---

## User Requirements

- 重新实现装备选择面板的列表态，并严格对照设计稿。
- 面板仍放在现有右侧抽屉内，内容区改为左右两栏：左侧为装备分类导航，右侧为当前分类下的装备列表。
- 点击左侧分类后，右侧列表需立即联动更新；支持搜索过滤；点击装备后继续进入现有编辑态。
- 需要优先使用现成组件，缺失时再由基础组件组合实现，并保留完整交互、响应式和可访问性。

## Product Overview

- 面板整体为深色游戏风格侧栏，顶部包含标题与分隔线，下方展示 Tending Item 标签组。
- 主体为 Advanced 双栏区域：左栏为层级分类树，右栏为搜索框加紧凑型装备列表。
- 选中项需要有明显高亮，品质颜色需区分清晰，整体视觉应与当前深色 UI 和设计稿保持一致。

## Core Features

- 左侧分类树的展开、收起、层级显示与选中高亮
- 右侧装备列表的分类联动、搜索过滤与品质颜色展示
- 打开抽屉后按当前装备槽预选对应分类，并支持切换后进入编辑态
- 移动端纵向适配、键盘可操作、焦点可见、滚动区域可用

## Tech Stack Selection

- 延续当前项目已验证的 React 18 + TypeScript + Vite
- 延续 Tailwind CSS 与现有 shadcn/ui 组件体系
- 复用仓库中已存在的 Drawer、Input、ScrollArea、Accordion、Button、Separator 和 lucide-react

## Implementation Approach

- 保留 `src/components/sections/gear-drawer.tsx` 作为抽屉状态容器，仅重做列表态内容，避免影响已存在的编辑态、右侧滑出动画和关闭逻辑。
- 仓库中已确认不存在现成的 `table-of-contents` 或 `list` 组件文件，因此基于现有 `Accordion`、`Button`、`ScrollArea`、`Input` 组合出左侧目录树和右侧列表，保持组件风格与可访问性一致。
- 在 `src/types/build.ts` 与 `src/lib/mock-build-data.ts` 中补充强类型的分类树、装备条目、品质字段、Tending Item 标签及槽位默认分类映射，替换 `gear-drawer.tsx` 当前的 `any` 和单层 mock 列表。
- 列表过滤采用“分类筛选 + 搜索词”双条件派生；复杂度为 O(n)，n 为当前可见装备条目数。通过 `useMemo` 缓存分类映射和过滤结果，避免输入搜索时重复遍历整个结构。
- 视觉上按 Figma 的 448px 内容区、192px 左栏、240px 右栏对齐；外层 Drawer 优先保持当前桌面右滑壳层，以降低对编辑态宽度和切换动画的回归风险。

## Implementation Notes

- 复用 `src/components/ui/scroll-area.tsx` 现有滚动方案，继续保持“可滚动但滚动条隐藏”的行为。
- 不做与本次需求无关的编辑态重写，只调整列表态的数据接入点和状态切换衔接。
- 统一使用新类型替换 `selectedItem: any`，确保列表态和编辑态共享同一装备数据契约。
- 图标和文案优先复用本地 Figma 资源与 mock 数据；若局部资源缺失，先保留可替换占位，避免阻塞交互实现。

## Architecture Design

- `GearSection`：继续负责装备槽点击和 `selectedSlot` 传递。
- `GearDrawer`：继续负责抽屉开关、`viewState`、选中装备和列表态到编辑态的切换。
- 新的列表态组件：负责标题、Tending Item、左侧分类导航、右侧搜索和装备列表渲染。
- `types/build.ts` 与 `mock-build-data.ts`：提供选择面板所需的强类型数据模型和 mock 数据。

## Directory Structure Summary

本次改造建议保持 Drawer 外壳稳定，将复杂列表态拆为独立组件，并补齐类型与 mock 数据，降低回归风险并提升可维护性。

```text
/Users/rockly/Documents/tld_fe/
├── src/
│   ├── components/
│   │   └── sections/
│   │       ├── gear-drawer.tsx
│   │       └── gear-select-panel.tsx
│   ├── lib/
│   │   └── mock-build-data.ts
│   └── types/
│       └── build.ts
```

- `src/components/sections/gear-drawer.tsx` [MODIFY]  
Drawer 状态容器。替换当前单栏列表态为新的双栏选择面板，保留现有编辑态、返回逻辑、右滑动画、外部点击关闭和确认关闭行为；只做最小必要联动改造。

- `src/components/sections/gear-select-panel.tsx` [NEW]  
装备选择列表态组件。实现标题、分隔线、Tending Item 标签流、Advanced 双栏结构、左侧目录树、右侧搜索框和紧凑列表；负责分类选中、展开收起、搜索联动、空状态和移动端降级布局。

- `src/lib/mock-build-data.ts` [MODIFY]  
选择面板数据源。新增分类树、装备条目、品质颜色、Tending Item 标签和槽位默认分类映射；优先采用扁平条目加 `categoryId` 的结构，便于筛选和后续替换为真实数据。

- `src/types/build.ts` [MODIFY]  
类型定义文件。新增目录节点、装备条目、品质类型、筛选状态等接口，替换当前选择面板相关 `any`，确保列表态和编辑态共享稳定的数据结构。

## Design Direction

采用高质感暗黑游戏面板风格，延续现有右侧抽屉容器，重点重构列表态的视觉层级与信息密度，做到“窄侧栏内高信息承载但不拥挤”。

## Layout Plan

- 顶部区：左对齐 `Select Item` 标题，下方 1px 分隔线，保留明显的顶部留白。
- Tending Item 区：两行紧凑标签流，金色表示传奇类，粉紫表示 Craft 类，整体像筛选提示条。
- Advanced 区：外层为一体化描边面板，左栏为目录树，右栏为搜索与列表，中间用竖线分隔。
- 左栏目录：父类灰色，子类浅色，当前项为浅透明高亮底；展开箭头与缩进层级清楚。
- 右栏列表：顶部黑色搜索框，列表为 24px 图标加单行名称，条目紧凑排列，支持长列表滚动。
- 响应式：桌面维持双栏；窄屏时改为上下堆叠，目录置顶，列表保持易点按与可滚动。

## Interaction Style

- 分类点击立即切换右侧列表，并保持当前选中态可见。
- 搜索为即时过滤，不打断目录选中态。
- 悬停、焦点、选中都采用低饱和高对比反馈，保证深色背景下的清晰度。
- 动效保持克制，延续现有 Drawer 的平滑滑出和列表态切换节奏。

## Agent Extensions

### SubAgent

- **code-explorer**
- Purpose: 复核 Gear Drawer 相关依赖、可复用组件和实际受影响文件
- Expected outcome: 明确改造边界，避免误伤编辑态和其他区块

### Skill

- **shadcn**
- Purpose: 选择并组合现有 shadcn 组件实现目录树、搜索框、列表与交互细节
- Expected outcome: 产出符合 shadcn 规范且可访问的双栏选择面板

### MCP

- **Figma**
- Purpose: 校准 345_752 设计稿中的尺寸、颜色、间距、图标与层级关系
- Expected outcome: 新列表态在布局和视觉细节上高度贴合设计稿��稿