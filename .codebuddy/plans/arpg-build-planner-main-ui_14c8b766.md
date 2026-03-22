---
name: arpg-build-planner-main-ui
overview: 基于提供的 Figma 原型与素材，在当前工作区落地一个仅前端的 ARPG Build Planner 主界面。实现将采用 React + Vite + Tailwind + shadcn/ui，优先复刻暗黑视觉、区块结构与交互布局，并使用 Mock 数据完成英雄特性、技能、天赋、神格石板、装备与右侧属性面板。
design:
  architecture:
    framework: react
    component: shadcn
  styleKeywords:
    - Dark Fantasy Dashboard
    - ARPG Build Planner
    - Blue Accent
    - Layered Cards
    - Game-like Slots
    - Responsive Dense Layout
  fontSystem:
    fontFamily: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif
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
      - "#489FFA"
      - "#FAC515"
    background:
      - "#0C0E12"
      - "#13161B"
      - "#22262F"
      - "#F5F7FA"
      - "#FFFFFF"
    text:
      - "#F7F7F7"
      - "#CECFD2"
      - "#94979C"
      - "#101828"
    functional:
      - "#86EB43"
      - "#EF4444"
      - "#F59E0B"
      - "#2E90FA"
todos:
  - id: map-figma
    content: 使用[mcp:Figma]与figma.html梳理版式、资源和视觉令牌
    status: completed
  - id: scaffold-app
    content: 使用[skill:shadcn]初始化Vite工程并接入主题系统
    status: completed
    dependencies:
      - map-figma
  - id: build-primary-sections
    content: 实现主框架、侧栏、页头及Hero/Skill/Gear区块
    status: completed
    dependencies:
      - scaffold-app
  - id: build-secondary-sections
    content: 实现Talent、Divinity、Pactspirit与Stat/Cal面板
    status: completed
    dependencies:
      - build-primary-sections
  - id: responsive-polish
    content: 使用[subagent:code-explorer]复核响应式、主题切换与资源接线
    status: completed
    dependencies:
      - build-secondary-sections
---

## User Requirements

- 开发一个暗黑风格的 ARPG 角色构建规划器主界面，整体观感接近 Maxroll.gg 的高密度游戏配装页。
- 严格遵循提供的 Figma 设计稿样式，重点还原左侧图标导航、顶部标题与操作区、左侧构建内容区、右侧 Stat/Cal 统计面板的层级与视觉节奏。
- 仅生成前端代码，英雄特性、角色技能、天赋、神格石板、装备栏位、契灵与命运等内容可使用 Mock 数据。

## Product Overview

- 页面是一个单屏主工作台，用于集中展示角色身份、成长节点、技能搭配、装备选择、天赋与神格配置，以及右侧属性统计。
- 视觉上以深黑与深灰背景为主，搭配蓝色高亮、金色稀有标签、清晰卡片边框和游戏化图标槽位，呈现强烈的 ARPG 暗黑氛围。
- 默认以暗黑主题作为主展示效果，同时提供主题切换入口，保证不同设备下仍保持结构清晰、信息完整。

## Core Features

- 英雄信息与 Hero Trait 阶段卡片展示
- 技能主槽、辅助槽与装备栏位选择展示
- 天赋树、神格石板、契灵与命运链路展示
- 右侧 Stat/Cal 面板、主题切换与响应式布局适配

## Tech Stack Selection

- 已验证当前工作区 `/Users/rockly/Documents/tld_fe` 仅包含资源目录与 shadcn 文档目录，不存在 `package.json`、`components.json`、`vite.config.*`、`tsconfig.json` 或现成前端入口。
- 因用户明确要求 shadcn UI，且当前无现成应用骨架，最合适的方案是在工作区根目录新建一个 React + TypeScript + Vite + Tailwind CSS + shadcn/ui 前端工程。
- 直接复用现有设计资源：主蓝图来自 `/Users/rockly/Documents/tld_fe/.codebuddy/figma/96_20977/figma.html`，图片资源来自 `/Users/rockly/Documents/tld_fe/assets/CodeBubbyAssets/96_20977`。

## Implementation Approach

- 以 `figma.html` 为第一实现依据，先提取布局、尺寸、颜色、区块顺序与资源映射，再重建为语义化 React 组件，而不是照搬导出的绝对定位 HTML。
- 页面采用“暗色优先、数据驱动、区块组件化”的实现方式：桌面端保持左内容区 + 右统计面板双栏结构，平板与手机端将右侧面板下移并让顶部操作区自动换行。
- shadcn/ui 仅引入必要组件，如 Button、Card、Tabs、Switch、Separator、ScrollArea，避免无关组件膨胀；主题切换仅作用于设计令牌和样式变量，不改动页面结构。
- 性能上，页面主要是静态 Mock 数据驱动渲染，复杂度为 O(n)，n 为技能槽、装备槽、节点和统计行数量总和。主要瓶颈是图标资源加载，需通过资源清单按需引用、稳定数据结构和减少重复渲染来控制首屏开销。
- 为避免技术债，优先复用 shadcn 的现有交互原语和统一样式约定；仅在 Figma 导出样式无法直接表达时，使用局部自定义样式补足视觉细节。

## Implementation Notes

- Figma 导出 HTML 内包含大量 `file:///...` 绝对资源路径，浏览器构建后不可直接使用，必须统一改造成工程内可解析的资源清单或相对导入方式。
- 导出稿中存在大量绝对定位、单行内联样式和非直接可复用的边框/渐变效果，应提炼为主题令牌、卡片基类和共享区块样式，保证可维护性与响应式能力。
- 暗黑主题需尽量贴合 Figma；亮色主题应保持相同层级、信息密度和交互结构，但以等价浅色令牌映射实现，不额外扩展业务范围。
- 当前范围仅限前端界面与 Mock 交互：Stat/Cal 切换、按钮状态、栏位显示与主题切换可以是展示级逻辑，不实现真实 BD 计算引擎或后端持久化。
- 为控制改动范围，Mock 数据、资源映射、主题令牌放在 `src/lib/*`；各业务区块保持展示组件职责，避免把数据定义、布局和交互状态混杂在同一文件。

## Architecture Design

- **App Shell**：负责主题提供、全局背景、响应式容器与基础页面骨架。
- **Layout Layer**：负责左侧图标导轨、顶部标题操作区、主内容列、右侧 Stat/Cal 面板。
- **Feature Sections**：拆分为 Hero Trait、Skill、Gear、Talent、Divinity Slate、Pactspirit/Destiny 六个主区块。
- **Shared UI Layer**：抽取区块标题、图标槽位、统计行、主题切换器、统一卡片容器等复用单元。
- **Data Layer**：使用类型化 Mock 数据、Figma 资源映射表和主题令牌统一驱动页面。

## Directory Structure

整体会在 `/Users/rockly/Documents/tld_fe` 下新建前端工程，并复用现有 Figma 导出资源，不改动资源原文件。

```text
/Users/rockly/Documents/tld_fe/
├── package.json                         # [NEW] 前端工程依赖与脚本定义；用于 Vite、Tailwind、shadcn/ui 运行与构建。
├── components.json                      # [NEW] shadcn 配置文件；定义组件输出目录、样式基础与别名。
├── index.html                           # [NEW] Vite 入口 HTML；挂载 React 根节点并承载主题初始类名。
├── vite.config.ts                       # [NEW] Vite 配置；设置路径别名、构建行为与资源解析。
├── tsconfig.json                        # [NEW] TypeScript 主配置；对齐 React/Vite 与路径别名。
├── tailwind.config.ts                   # [NEW] Tailwind 配置；扩展 Figma 对应颜色、阴影、圆角与断点。
├── postcss.config.js                    # [NEW] Tailwind/PostCSS 接线文件。
├── src/
│   ├── main.tsx                         # [NEW] 应用入口；挂载主题提供器与根组件。
│   ├── App.tsx                          # [NEW] 页面装配入口；组织整体 Build Planner 主界面。
│   ├── index.css                        # [NEW] 全局样式与主题变量；定义暗黑/亮色令牌和基础排版。
│   ├── lib/
│   │   ├── utils.ts                     # [NEW] shadcn 通用工具；如类名合并等基础方法。
│   │   ├── theme-tokens.ts              # [NEW] Figma 颜色、边框、阴影、间距令牌映射。
│   │   ├── figma-assets.ts              # [NEW] 资源清单；把现有 SVG/PNG 转成工程可复用引用。
│   │   └── mock-build-data.ts           # [NEW] 页面所需的英雄、技能、装备、天赋、统计 Mock 数据。
│   ├── types/
│   │   └── build.ts                     # [NEW] Build Planner 数据类型定义；约束各区块的 Mock 结构。
│   ├── components/
│   │   ├── providers/
│   │   │   └── theme-provider.tsx       # [NEW] 主题上下文与持久化；驱动暗黑/亮色切换。
│   │   ├── layout/
│   │   │   ├── app-shell.tsx            # [NEW] 页面总体壳层；负责栅格、容器与响应式编排。
│   │   │   ├── side-rail.tsx            # [NEW] 左侧图标导航导轨；还原选中态与竖向导航结构。
│   │   │   ├── top-header.tsx           # [NEW] 顶部标题与操作按钮区；含欢迎文案与功能按钮。
│   │   │   └── stats-panel.tsx          # [NEW] 右侧 Stat/Cal 面板；实现页签切换与统计分组展示。
│   │   ├── shared/
│   │   │   ├── section-header.tsx       # [NEW] 区块标题头；统一标题、分隔线和操作图标样式。
│   │   │   ├── icon-slot.tsx            # [NEW] 游戏化槽位组件；复用到技能、装备、节点等展示。
│   │   │   ├── stat-row.tsx             # [NEW] 统计行组件；复用到基础、抗性、伤害等列表。
│   │   │   └── theme-toggle.tsx         # [NEW] 主题切换控件；放置在页头或侧栏快捷区。
│   │   ├── sections/
│   │   │   ├── hero-trait-section.tsx   # [NEW] 英雄信息与 Trait 里程碑区块。
│   │   │   ├── skill-section.tsx        # [NEW] 技能主卡与辅助槽区块。
│   │   │   ├── gear-section.tsx         # [NEW] 装备栏位与快捷操作区块。
│   │   │   ├── talent-section.tsx       # [NEW] 天赋链路区块。
│   │   │   ├── divinity-slate-section.tsx # [NEW] 神格石板矩阵区块。
│   │   │   └── pactspirit-destiny-section.tsx # [NEW] 契灵与命运链路区块。
│   │   └── ui/
│   │       ├── button.tsx               # [NEW] shadcn Button；用于页头与操作按钮。
│   │       ├── card.tsx                 # [NEW] shadcn Card；用于区块卡片与统计容器。
│   │       ├── tabs.tsx                 # [NEW] shadcn Tabs；用于 Stat/Cal 切换。
│   │       ├── switch.tsx               # [NEW] shadcn Switch；用于主题切换。
│   │       ├── separator.tsx            # [NEW] shadcn Separator；用于区块与信息分隔。
│   │       └── scroll-area.tsx          # [NEW] shadcn ScrollArea；用于长内容与面板滚动。
└── assets/CodeBubbyAssets/96_20977/*    # [REUSE] 现有 Figma 导出 SVG/PNG 资源；保持不改动，仅通过资源清单引用。
```

## 设计方向

- 采用桌面优先的暗黑 ARPG 控制台布局，严格贴合 Figma 中 48px 左导轨、顶部页头、左侧主编辑区与右侧悬浮统计面板的版式关系。
- 主视觉以深黑背景、深灰卡片、冷蓝高亮和金色稀有标签构成，营造类似 Maxroll.gg 的专业配装台观感，同时保留更强的游戏感与收藏品展示气质。
- 卡片边框、内阴影、图标槽位与轻微发光高亮要形成明确层级，避免平铺；按钮、页签、开关和标题头统一使用 shadcn 组件样式进行二次定制。
- 响应式上，桌面维持双栏；平板将右侧统计区下移；手机端区块纵向堆叠，顶部操作按钮自动折行，左导轨转为紧凑入口，不牺牲核心信息可读性。
- 主界面至少包含四个关键视觉块：左侧图标导轨、顶部页头操作区、中央 Build 区块群、右侧 Stat/Cal 面板；其中中央内容继续拆为 Hero Trait、Skill、Gear、Talent、Divinity Slate、Pactspirit/Destiny 六段连续工作流。

## Agent Extensions

- **shadcn**
- Purpose: 获取并遵循 shadcn 组件规范，确定初始化方式、所需组件清单、导入路径与组合模式。
- Expected outcome: 输出与新工程兼容的 shadcn/ui 组件结构，确保 Button、Card、Tabs、Switch、Separator、ScrollArea 的用法一致且可维护。

- **Figma**
- Purpose: 结合已验证的 `figma.html` 主蓝图，对关键节点、尺寸、资源和视觉细节做补充校验。
- Expected outcome: 得到更稳定的设计映射依据，减少区块尺寸、图标资源和层级样式偏差。

- **code-explorer**
- Purpose: 在工程初始化后快速检查新建文件、组件接线与样式令牌落点，避免遗漏或路径错误。
- Expected outcome: 确认页面入口、区块组件、Mock 数据、资源清单和主题系统之间的引用关系完整可实施。