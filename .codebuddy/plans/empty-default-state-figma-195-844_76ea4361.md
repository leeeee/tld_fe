---
name: empty-default-state-figma-195-844
overview: 按最新 Figma `195_844` 设计，将当前带已选内容的混合界面还原为默认空置态，并同步修正整体视觉、间距、布局与资源映射。重点是替换旧版 `96_20977` 资源引用、调整各 section 的空态结构，并让页面整体样式与 Figma 的桌面稿一致。
design:
  architecture:
    framework: react
    component: shadcn
  styleKeywords:
    - Deep Dark
    - Precision Layout
    - Game Workbench
    - Dense Desktop
    - Subtle Metallic Borders
  fontSystem:
    fontFamily: Noto Sans
    heading:
      size: 24px
      weight: 600
    subheading:
      size: 18px
      weight: 600
    body:
      size: 14px
      weight: 400
  colorSystem:
    primary:
      - "#2E90FA"
      - "#F7F7F7"
      - "#373A41"
    background:
      - "#0C0E12"
      - "#13161B"
      - "#000000"
    text:
      - "#F7F7F7"
      - "#CECFD2"
      - "#94979C"
      - "#545454"
    functional:
      - "#2E90FA"
      - "#12B76A"
      - "#FAC515"
      - "#EF4444"
todos:
  - id: sync-figma-assets
    content: 使用[mcp:Figma]核对195_844节点并重写figma-assets.ts、mock-build-data.ts、build.ts
    status: completed
  - id: lock-desktop-shell
    content: 调整App.tsx、index.css、app-shell.tsx、side-rail.tsx为固定深色桌面骨架
    status: completed
    dependencies:
      - sync-figma-assets
  - id: rebuild-header-and-panel
    content: 使用[skill:shadcn]重做top-header.tsx、section-header.tsx、stats-panel.tsx
    status: completed
    dependencies:
      - sync-figma-assets
      - lock-desktop-shell
  - id: empty-core-sections
    content: 重构hero-trait-section.tsx、skill-section.tsx、gear-section.tsx、icon-slot.tsx为空置默认态
    status: completed
    dependencies:
      - sync-figma-assets
      - rebuild-header-and-panel
  - id: polish-secondary-sections
    content: 重构talent-section.tsx、divinity-slate-section.tsx、pactspirit-destiny-section.tsx、stat-row.tsx对齐终稿
    status: completed
    dependencies:
      - sync-figma-assets
      - rebuild-header-and-panel
  - id: final-visual-pass
    content: 清理旧96_20977与主题切换残留并完成桌面端视觉回归检查
    status: completed
    dependencies:
      - empty-core-sections
      - polish-secondary-sections
---

## User Requirements

- 以最新 Figma 版本 195_844 为唯一对齐基准，把当前桌面端页面从“局部已填充、局部空置”的混合状态，整体切换为“全空置默认状态”。
- 精确还原设计稿中的主布局、标题区、区块头部按钮、边框、圆角、背景层级、图标、文案、行高与间距；当前实现与最新设计冲突时，以最新设计为准。
- 重点修正 Hero Trait、Skill、Gear、Pactspirit &amp;&amp; Destiny 的默认空置内容；Talent、Divinity Slate、右侧 Stat/Cal 面板保留既有结构语义，但视觉样式、密度和排版需改到最新稿。

## Product Overview

- 页面是一个桌面端深色构筑工作台：左侧为窄导航 rail，中间为主内容区，右侧为固定统计面板。
- 默认进入页面时，所有可选构筑区域均呈未选择状态，以空槽底图、占位图标和灰色引导文案展示，整体视觉更统一、克制、规整。

## Core Features

- Hero Trait：展示 “Select your Hero” 占位行与 4 个等级空槽位。
- Skill：在同一 Skill section 内展示 1 个主技能占位卡和 8 个 support 空置区块。
- Gear：展示整套装备空槽底图，并保留右侧 Craft New Item / Inventory 操作区。
- Pactspirit &amp;&amp; Destiny：展示 3 条统一样式的空置占位行。
- Talent、Divinity Slate、Stat/Cal：按最新稿重做边框、尺寸、间距和文字层级，确保右侧面板与左侧区块视觉一致。

## Tech Stack Selection

- 前端框架：React 18 + TypeScript
- 构建工具：Vite 5
- 样式体系：Tailwind CSS 3 + `src/index.css` 中的 CSS variables
- 组件基础：shadcn/ui 与 Radix primitives（当前已在 Button、Tabs、ScrollArea、Tooltip 中使用）
- 静态资源：`import.meta.url` + `src/lib/figma-assets.ts` 的 `svg/png` helper，资源目录已确认是 `/Users/rockly/Documents/tld_fe/assets/CodeBubbyAssets/195_844`

## Implementation Approach

- 保持现有单页工作台结构不变，沿用 `layout / sections / shared / lib` 的分层，只对视觉与静态展示数据做重建，不新增路由和业务状态。
- 先统一资产源与数据模型，再改组件。顺序是：`figma-assets.ts` 切到 195_844；`mock-build-data.ts` 改成最新默认空置态数据；最后逐个组件按 Figma 尺寸与层级重排。这样可以先消除资源错位，再减少组件层 hardcode 带来的回归。
- 对类型做最小必要扩展，而不是在各 section 里继续拼接 URL：  
- `NavItem` 需要支持多图层 icon，因为最新 rail 第 3 个导航是叠层图标；  
- `GearSlot` 需要支持底板图和叠加占位图标，因为装备槽不是简单单图；  
- Skill 与 Pact 区块需要显式的空置卡行数据，因为当前“已选技能/契灵”模型无法表达最新默认态。
- 性能上仍是静态展示页：资源读取为 O(1)，各区块渲染为小规模 O(n) 列表；不引入运行时测量、DOM 查询、动画库或 Figma 解析逻辑，避免额外重排与不必要 re-render。
- 技术债控制上，优先复用现有 `SectionHeader`、`IconSlot`、`StatRow`、Button、Tabs、ScrollArea 的入口；只有在现有 API 无法表达新稿时，才做小幅共享组件扩展，不改基础 ui 组件签名。

## Implementation Notes

- `/Users/rockly/Documents/tld_fe/src/lib/figma-assets.ts` 与 `/Users/rockly/Documents/tld_fe/src/lib/mock-build-data.ts` 必须一起改；如果只切资源根目录，当前 `132`、`164` 等旧稿 id 会直接失效。
- 需要彻底清掉当前代码里对 `96_20977` 的手写路径，尤其是 `gear-section.tsx`；区块组件不应再自行拼资源 URL。
- 固定深色视觉建议从挂载链移除主题切换依赖，并在 `App.tsx` + `index.css` 中直接确保深色默认态，避免 localStorage 回放旧主题导致首屏闪动。
- 右侧面板优先精确还原默认可见的 `Stat` 视图；`Cal` 若经 Figma 复核没有隐藏内容稿，应改成与终稿一致的保守占位，而不是保留当前偏离较大的指标卡。
- 本轮只改桌面主画布与共享视觉层，不做无关的移动端重设计、状态管理改造或资产命名重构。

## Architecture Design

- 外壳层：`App.tsx` 挂载固定深色页面，`AppShell` 负责 48px rail、1216px 内容区、800/384 双栏主布局。
- 布局层：`SideRail`、`TopHeader`、`StatsPanel` 负责页面级结构与操作区。
- 区块层：6 个 section 组件分别渲染 Hero、Skill、Gear、Talent、Divinity Slate、Pactspirit &amp;&amp; Destiny。
- 共享层：`SectionHeader` 统一标题栏规则，`IconSlot` 统一装备槽空态外观，`StatRow` 统一右栏数据行样式。
- 静态数据层：`figma-assets.ts` 提供资源寻址，`mock-build-data.ts` 提供最新默认态数据，`build.ts` 维护显示模型。

数据关系为：`figma-assets.ts` → `mock-build-data.ts` → `shared/layout/sections` → `AppShell`

## Directory Structure

### Directory Structure Summary

本次改动不新增页面，全部集中在现有 `src` 层的挂载入口、布局组件、共享视觉组件和静态数据文件中。

- [MODIFY] `/Users/rockly/Documents/tld_fe/src/App.tsx`：从挂载链移除旧的主题切换依赖，直接输出固定深色工作台入口；避免旧主题状态影响终稿首屏。
- [MODIFY] `/Users/rockly/Documents/tld_fe/src/index.css`：收敛为终稿深色变量，移除与 Figma 冲突的浅色/径向背景效果，统一背景、边框、文字层级。
- [MODIFY] `/Users/rockly/Documents/tld_fe/src/lib/figma-assets.ts`：把资产基路径切到 `assets/CodeBubbyAssets/195_844`，统一导出最新 logo、按钮图标、分隔线及 `svg/png` helper。
- [MODIFY] `/Users/rockly/Documents/tld_fe/src/lib/mock-build-data.ts`：重写导航、Hero 空槽、Skill 占位卡、Gear 槽位底板、Talent 节点链、Divinity Slate、Pact 占位行和 Stat 数据。
- [MODIFY] `/Users/rockly/Documents/tld_fe/src/types/build.ts`：扩展多图层导航、装备底板/叠层、Skill/Pact 默认态等类型，保证数据结构能准确表达最新稿。
- [MODIFY] `/Users/rockly/Documents/tld_fe/src/components/layout/app-shell.tsx`：按 1280 外框、1216 内容宽、800/384 双栏和最新间距重排页面骨架。
- [MODIFY] `/Users/rockly/Documents/tld_fe/src/components/layout/side-rail.tsx`：实现 48px rail、选中态右边线、底部帮助按钮和组合导航图标。
- [MODIFY] `/Users/rockly/Documents/tld_fe/src/components/layout/top-header.tsx`：替换为最新英文标题、副标题与三按钮操作，移除主题切换入口和旧中文营销文案。
- [MODIFY] `/Users/rockly/Documents/tld_fe/src/components/layout/stats-panel.tsx`：重做 384px 右栏面板、Stat/Cal 分段切换壳、分组列表容器和默认可见内容样式。
- [MODIFY] `/Users/rockly/Documents/tld_fe/src/components/shared/section-header.tsx`：支持不同 section 的操作 icon 数量、尺寸、间距与分隔线位置。
- [MODIFY] `/Users/rockly/Documents/tld_fe/src/components/shared/icon-slot.tsx`：支持装备空槽底图、叠层 icon、精确 tall/regular 尺寸以及更弱化的 hover。
- [MODIFY] `/Users/rockly/Documents/tld_fe/src/components/shared/stat-row.tsx`：更新统计行的文字层级、连接线、行高和强调值样式。
- [MODIFY] `/Users/rockly/Documents/tld_fe/src/components/sections/hero-trait-section.tsx`：改为 `Select your Hero` 占位行和 4 个等级空槽位。
- [MODIFY] `/Users/rockly/Documents/tld_fe/src/components/sections/skill-section.tsx`：改为同一 Skill section 内 1 个主技能占位卡与 8 个 support 空置区块。
- [MODIFY] `/Users/rockly/Documents/tld_fe/src/components/sections/gear-section.tsx`：改为全空装备槽矩阵与右侧 `Craft New Item / Inventory` 操作区，并移除旧资源硬编码。
- [MODIFY] `/Users/rockly/Documents/tld_fe/src/components/sections/talent-section.tsx`：按终稿重排 4 行节点链、连线长度与区块密度。
- [MODIFY] `/Users/rockly/Documents/tld_fe/src/components/sections/divinity-slate-section.tsx`：按终稿资源重建中心石板阵列和外层留白。
- [MODIFY] `/Users/rockly/Documents/tld_fe/src/components/sections/pactspirit-destiny-section.tsx`：改为 `Pactspirit &amp;&amp; Destiny` 标题和 3 条统一空置占位行。

## Key Code Structures

- `NavItem` 建议从单一 `icon` 扩展为可表达单图或多图层图标的结构，供 rail 精确还原叠层图标。
- `GearSlot` 建议拆分为槽位底板图、中心占位 icon、标签文案等字段，避免继续复用“已装备物品图”语义。
- Skill 与 Pact 数据建议显式区分“占位卡/占位行”和“已填充内容”，避免默认态继续被旧 mock 数据污染。

## 设计方案

- 采用深色、高密度、桌面优先的构筑工作台视觉，严格贴合最新 Figma 的 48px 左 rail、1216px 内容区和 800/384 双栏比例。
- 顶部标题区使用简洁英文标题与三按钮操作，弱化装饰，强调边框、留白和精确对齐。
- Hero、Skill、Gear、Pactspirit 统一使用“空槽底图 + 占位图标 + 灰色引导文案”的默认态语言，避免出现任何已构筑内容。
- Talent、Divinity Slate、Stat/Cal 保持静态信息结构，但收紧圆角、分隔线和字距，让整页更接近设计稿的冷静、克制和专业感。

## Agent Extensions

### MCP

- **Figma**
- Purpose: 复核 195_844 画板节点尺寸、间距、按钮层级、隐藏态信息和缺失资源映射。
- Expected outcome: 得到可直接落地的桌面端尺寸与资源清单，避免与最新稿出现二次偏差。

### Skill

- **shadcn**
- Purpose: 复用并校准现有 Button、Tabs、ScrollArea 等组件的组合与样式覆盖方式。
- Expected outcome: 顶部按钮、Stat/Cal 切换和滚动容器在不破坏现有组件 API 的前提下符合终稿。