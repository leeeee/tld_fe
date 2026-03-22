# tld-fe

一个基于 `React + TypeScript + Vite` 的 RPG Build 配置前端原型，重点覆盖角色养成页的核心交互：技能、天赋、装备筛选与属性面板联动。

## 项目定位

这个项目的目标不是“做一个通用后台”，而是快速构建一套**高还原、强交互**的 Build Planner UI：

- 左侧/顶部导航 + 主内容区 + 右侧属性面板
- 模块化分区（Hero Trait / Skill / Gear / Talent / Divinity / Pactspirit）
- 装备位点击后打开 Drawer，按 Slot 自动过滤分类与物品
- 使用 mock 数据驱动，便于快速迭代 UI 与交互

---

## 快速开始

### 1) 安装依赖

```bash
npm install
```

### 2) 本地开发

```bash
npm run dev
```

### 3) 生产构建

```bash
npm run build
```

### 4) 预览构建产物

```bash
npm run preview
```

> 当前 `package.json` 未提供测试脚本（如 `test` / `lint`）。

---

## 技术栈

- `React 18`
- `TypeScript 5`
- `Vite 5`
- `Tailwind CSS 3`
- `shadcn/ui`（基于 Radix UI 封装）
- `lucide-react` / `react-icons`
- `vaul`（Drawer 体验）

---

## 目录结构（核心）

```txt
src/
├── components/
│   ├── layout/      # 页面骨架：AppShell、导航、头部、属性面板
│   ├── sections/    # 业务模块区块（Gear、Skill、Talent...）
│   ├── shared/      # 通用小组件（Slot、标题、属性行）
│   └── ui/          # shadcn/ui 基础组件
├── lib/
│   ├── mock-build-data.ts   # 主要 mock 数据与装备分类配置
│   ├── figma-assets.ts       # 资源映射
│   └── theme-tokens.ts       # 主题 token
├── types/
│   └── build.ts              # 业务类型定义
├── App.tsx
└── main.tsx
```

---

## 关键开发细节

## 1) 别名与工程配置

- 路径别名：`@/* -> src/*`
- Vite 中同样配置 `@ -> ./src`
- Tailwind 扫描：`./index.html` + `./src/**/*.{ts,tsx}`

## 2) 数据驱动 UI

主要数据集中在 `src/lib/mock-build-data.ts`：

- `gearSlots`：装备位定义（含 tooltip label）
- `gearSelectCategoryTree`：装备分类树（TOC）
- `gearSelectItems`：可选装备列表
- `gearSelectSlotConfigs`：**Slot -> 分类过滤规则**（默认分类 + 可见分类）

这让你可以通过改数据而不是改组件来完成大多数展示逻辑调整。

## 3) Gear 交互链路（重点）

交互流：

1. 用户点击 `GearSection` 的 Slot
2. 打开 `GearDrawer`
3. `GearDrawer` 根据 `selectedSlot` 读取 `gearSelectSlotConfigs`
4. 复用 `GearSelectPanel` 的 TOC，仅显示当前 Slot 相关分类
5. 列表与下拉都只展示可见分类下的物品

核心收益：

- 复用 TOC 组件，不额外维护第二套树
- 分类与物品过滤统一收敛在 Drawer，状态更可控
- Slot tooltip 与分类语义一致，认知成本低

## 4) 类型约束

在 `src/types/build.ts` 中，`GearSlotId` 与 `GearSlotCategoryConfig` 用于约束配置合法性，减少 Slot/分类映射写错的概率。

---

## 开发建议（团队协作向）

## 1) 新增一个装备位

最小改动路径：

1. 在 `GearSlotId` 增加新 id
2. 在 `gearSlots` 补 slot 元数据（label/frame/marker）
3. 在 `gearSelectSlotConfigs` 增加该 slot 的默认分类和可见分类
4. 在 `gearSelectItems` 补对应分类物品

## 2) 调整分类显示逻辑

优先改 `gearSelectSlotConfigs.visibleCategoryIds`，不要直接在 UI 组件里硬编码条件。

## 3) 组件分层原则

- `sections/`：业务组合与状态编排
- `shared/`：跨模块可复用的小组件
- `ui/`：通用基础控件

保持这三层职责清晰，后续重构成本最低。

---

## 已知现状

- 目前是 mock 数据驱动，未接入后端接口
- 无自动化测试脚本
- 无 `.env.example`、`.nvmrc` / `.node-version`

如果准备进入多人协作阶段，建议补齐：

- `lint + format + commit hook`
- 单元测试/交互测试（优先覆盖 Gear 核心链路）
- 环境变量模板与 Node 版本约束

---

## 一句话总结

这是一个“**以交互还原为先**”的 Build Planner 前端原型：数据结构已经为后续扩展留好位，核心价值在于装备位筛选链路清晰、组件复用边界明确，适合继续向真实业务演进。