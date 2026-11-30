# 精简测试与 CI，并迁移到 Vitest Browser Mode 的可行性分析

日期：2026-11-30 · 结论对象：`cadence-ui` 主分支 · 落地状态：**已执行**（旧套件已删除、`plan` job 已移除）
约定：[testing.md](testing.md) · 决策：[ADR-030](adr.md#adr-030--tests-are-a-browser-smoke-lane-and-the-contract-suite-is-deleted)

---

## 1. 结论

**可行，已落地并完成删除。** 新的校验通道 `pnpm check`（= `pnpm verify`）实测 **17–20 秒**：
源码类型检查（12s）+ 源码 lint（0.2s）+ 一次 Chromium 浏览器测试（3.3s / 70 个断言）。

对比改动前：同一台机器上跑**单个组件**的一个 jsdom 测试文件就要 **71 秒**（进程 123s），
CI 是 8 个 job、约 1 小时、1,494 个用例。

一句话概括代价：**从「1494 个契约断言」降到「70 个冒烟断言」，从「证明动画契约成立」降到「证明组件能用」。**
这套取舍在快速迭代期是划算的，但它确实让动画、预算、分发三类回归失去自动检测能力——第 6 节如实列出。

---

## 2. 现状盘点（改动前）

### 2.1 测试资产规模

| 通道                |  文件数 |       行数 |    用例数 | 性质                                                   |
| ------------------- | ------: | ---------: | --------: | ------------------------------------------------------ |
| `tests/components/` |      77 |     23,994 |       780 | jsdom 兼容性 + 逐属性动画契约                          |
| `tests/runtime/`    |     143 |     29,056 |         — | 用 esbuild 打包真实组件、在 Chromium 里跑的 pilot 脚本 |
| `tests/e2e/`        |     109 |     24,635 |       424 | Playwright 对生产构建的整站断言（几何、逐帧、axe）     |
| `tests/lib/`        |      36 |      5,936 |       211 | 子进程型门禁（registry、安装矩阵、文档模板、预算）     |
| `tests/site/`       |      15 |      1,810 |        79 | 文档站单元测试                                         |
| `tests/fixtures/`   |      48 |      1,566 |         — | 回归输入                                               |
| **合计**            | **438** | **90,494** | **1,494** |                                                        |

### 2.2 CI 结构（改动前）

8 个 job：`prepare`（构建 registry 载荷并上传 artifact）→ `registry-check`、`runtime`、`gate`（8 文件矩阵）、
`browser`（Playwright 证据）都依赖该 artifact 才能开始；另有 `static`（3 路矩阵）、`branch-policy`、
`plan`、`check` 聚合。超时上限本身说明成本：`runtime` 30 分钟、`gate` 25 分钟/文件、`browser` 25 分钟。

`vitest.config.ts` 里 `testTimeout: 240_000` 的注释记录了原因：单个组件首个 v2 动作用例要冷启动全库审计，
实测 90.2s / 93.4s——一个"单测"因此有 4 分钟超时上限。

### 2.3 关键事实：门禁已经是红的

改动前 `pnpm typecheck` 报 5 处 `TS2322`（`button-native`、`native-div`、`toggle-native` 测试），
`pnpm lint` 报 19 条诊断，`docs/testing-quarantine.md` 用"环境噪声"条目兜住超时。

也就是说这套一小时通道**当前不提供判断力**：它既慢，又红，还需要一份解释文件。这是精简最硬的论据——
不是嫌它严格，是它已经不产生信号。删除后 `pnpm typecheck`（全量）**立即变绿**，反证那 5 个错误只存在于
测试文件里。

---

## 3. 实际改动

### 3.1 新增：单向快通道

| 文件                                    | 作用                                                                                 |
| --------------------------------------- | ------------------------------------------------------------------------------------ |
| `vitest.browser.config.ts`              | Vitest Browser Mode，Playwright + Chromium headless，只扫 `tests/smoke/**`           |
| `tests/smoke/registry-imports.test.tsx` | 64 个用例：63 个 `registry:ui/block` 入口在 Vite 下可解析、至少导出一个组件          |
| `tests/smoke/interactions.test.tsx`     | 6 个用例：button / input / switch / tabs / accordion / dialog 在真实浏览器完成主交互 |
| `tests/smoke/smoke.css`                 | 导入 `app/globals.css`（见 5.2，这是浏览器模式成立的前提）                           |
| `tsconfig.src.json`                     | 只覆盖出货源码 + 冒烟测试的 tsconfig（`typecheck:src`）                              |
| `docs/testing.md`                       | 约定本体                                                                             |

### 3.2 删除：旧套件整体移除

按决策执行，**不保留在仓库内**（Git 历史即归档）：

- `tests/components/`、`tests/e2e/`、`tests/runtime/`、`tests/lib/`、`tests/site/`、`tests/fixtures/`
- `tests/setup.ts`、`component-execution-plugin.mjs`、`component-execution.tsx`、`controller-execution.mjs`、
  `joint-motion-evidence.ts`、`motion-contract*`、`motion-observer.tsx`、`motion-v2-contract.ts`、`engine-viewport.ts`
- `vitest.config.ts`、`playwright.config.ts`、`docs/testing-quarantine.md`、`scripts/ci/affected-e2e-specs.mjs`

合计 **438 文件 / 90,494 行 / 1,494 用例**。同时移除依赖：`@testing-library/{dom,jest-dom,react,user-event}`、
`jsdom`、`@axe-core/playwright`；`@playwright/test` 换成 `playwright@1.64.1`（浏览器版本不变，
Vitest 的 playwright provider 只需要后者）。

脚本随之调整：`check-registry.mjs` 不再要求 `tests/components/<id>.test.tsx`，`motion-targets.mjs` 的
v2 测试文件门禁删除，`new-item.mjs` 不再脚手架测试文件，`compatibility-inventory.mjs` 的 `priorSuite` 置空。
其余 `scripts/*.mjs` 审计仍保留但处于休眠状态，可能引用已删除路径，只手动运行。

### 3.3 改写

| 文件                                                             | 改动                                                                                                                                                                                                         |
| ---------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `package.json`                                                   | `check` → `verify`（`typecheck:src` + `lint` + `test:smoke`）；`test` 指向冒烟通道；删除 `test:full`/`test:local`/`test:gate`/`test:e2e`/`test:site-js`/`check:full`；`lint` 只扫出货路径，全仓变 `lint:all` |
| `.github/workflows/check.yml`                                    | 8 个 job → 2 个（`verify` + `branch-policy`），`plan` 已移除，不再有 artifact 控制面                                                                                                                         |
| `AGENTS.md` / `CONTRIBUTING.md` / `README.md` / `docs/README.md` | 顶部「快速迭代」约定、校验循环重写、删除动作用新规则替换                                                                                                                                                     |
| `biome.json`                                                     | 站内预览关闭 `noImgElement`；移除 `tests/e2e` 覆写                                                                                                                                                           |
| `docs/adr.md`                                                    | 新增 ADR-030；索引指向它                                                                                                                                                                                     |
| `docs/animation-system*.md`                                      | 顶部加注：本文引用的 motion 测试辅助已删除，设计仍是目标，但不再被门禁约束                                                                                                                                   |

### 3.4 顺手修掉的既有红点

用 Biome **指定规则** + `--unsafe` 修复 16 个文件（`useTemplate`、`noUselessTernary`、`useOptionalChain`、
`noUnusedImports`），全部机械等价。其中 4 个出货文件被改动（`animated-text`、`pagination`、
`lib/avatar-layout.ts`、`lib/aspect-ratio-layout.ts`），**`public/r` 载荷哈希因此过期**，发布前必须
重跑 `pnpm registry:build`。

---

## 4. 实测数据

Windows / Node 22.22.2 / pnpm 12.21.0 / Playwright Chromium 已预装：

| 场景              | 命令                                                            | 用例 | 单文件耗时 |   进程总耗时 |
| ----------------- | --------------------------------------------------------------- | ---: | ---------: | -----------: |
| 旧通道 · 单个组件 | `vitest run --project runtime tests/components/button.test.tsx` |   21 |      71.2s | 123s（冷启） |
| 新通道 · 全量冒烟 | `vitest run --config vitest.browser.config.ts`                  |   70 |   3.1–3.4s |         4–6s |
| 新通道 · 完整门禁 | `pnpm verify`                                                   |   70 |          — |   **17–20s** |

拆分：`typecheck:src` 12s、`lint`（298 个出货文件）0.21s、浏览器通道 3.3s，其余为 pnpm 调度开销。
全量 `pnpm typecheck` 现在通过（删除测试后无错误）。CI 的 `verify` 墙钟主要由
`pnpm install` 与 `playwright install chromium` 决定，测试不再是瓶颈。

一次性成本：`pnpm add -D @vitest/browser@3.2.7 vitest-browser-react@1.0.1` 冷装 2 分 8 秒（网络慢），
已进入 lockfile。

---

## 5. Vitest Browser Mode 可行性

### 5.1 结论：可作为唯一测试运行时

- **版本组合已验证**：`vitest` 3.2.7 + `@vitest/browser` 3.2.7 + `vitest-browser-react` **1.0.1**。
  `vitest-browser-react` 2.x 会 `import "vitest/browser"`，该导出从 vitest 4 才有——装 latest 会直接报
  `Failed to resolve import "vitest/browser"`（本次踩到并已修正）。
- **浏览器来源**：Playwright provider 复用已装的 Chromium（`ms-playwright/chromium-1248`），本机零下载；
  CI 需 `playwright install --with-deps chromium`（30–60s，可缓存）。
- **能力覆盖**：真实布局、真实 `getComputedStyle`、真实 `PointerEvent`、真实焦点与 inert、真实 CSS 过渡。
  jsdom 那一整套 stub（`ResizeObserver`、`IntersectionObserver`、`matchMedia`、`scrollIntoView`、
  `elementFromPoint`、`offsetWidth`、`getBoundingClientRect`）在新通道里为零。

### 5.2 两个必须知道的前提（实测发现）

1. **必须加载真实样式表。** 不导入 `app/globals.css` 时，switch 的盒模型来自 `w-8 h-4`，没有 CSS 就没有盒，
   元素"不可见"，点击等待 30 秒超时；dialog 的遮罩层也会因缺少定位样式压住关闭按钮
   （`data-base-ui-inert` 拦截 pointer events）。导入后两者立即通过。
   **这反而是浏览器模式最大的价值**：测试里的几何就是消费者拿到的几何。
2. **逐帧动画断言不适合搬进来。** 新通道不写 transform/中间帧断言——真实引擎里这类断言依赖字体、
   rAF 调度与机器负载，天然不稳定（旧 e2e 因此要 `expect.poll` + 30s 超时 + 只跑 affected specs）。
   快速迭代期直接放弃这类覆盖，而不是降级搬运。

### 5.3 浏览器模式**不能**替代的部分

| 旧通道                   | 能否替代     | 原因                                                                   |
| ------------------------ | ------------ | ---------------------------------------------------------------------- |
| `tests/lib/*` 子进程门禁 | ❌           | 断言对象是文件系统与安装结果（载荷哈希、安装闭包、MDX 模板），不是 DOM |
| `tests/e2e/*` 整站路由   | ❌（成本高） | 需要 Next 生产构建 + 路由；浏览器模式跑 Vite 单页                      |
| 逐属性动画契约           | ❌（不建议） | 需要注入式编译器 + 逐帧采样，复杂度与不稳定性最高                      |
| 性能预算 / CLS           | ❌           | 需要构建产物与真机采样，属发布期事项                                   |
| SSR / no-JS              | ❌           | 浏览器模式只测客户端                                                   |
| 组件渲染与主交互         | ✅           | 已由 `tests/smoke/**` 承担                                             |
| 可访问性（axe）          | ✅（未做）   | axe-core 可注入浏览器页面，约 +1s；本期未加                            |

---

## 6. 风险登记（失去的能力）

| #   | 失去的能力                               | 可能性 | 影响 | 缓解                                                                             |
| --- | ---------------------------------------- | ------ | ---- | -------------------------------------------------------------------------------- |
| R1  | 动画回归（属性失去 owner、模式重复播放） | 高     | 中   | 动画改动人工在文档站过 full/reduced/none；API 稳定后恢复逐属性通道               |
| R2  | ADR-026 预算被突破无人知晓               | 中     | 中   | 已标注"暂停 ≠ 通过"；发布前按 Git 历史恢复预算脚本再跑                           |
| R3  | 分发破损（载荷过期、安装闭包缺依赖）     | 中     | 高   | 发布前 `pnpm registry:build && pnpm check:static`                                |
| R4  | 文档模板 / MDX 契约漂移                  | 高     | 低   | 接受；文档站可人工核对                                                           |
| R5  | 旧套件被误认为仍在运行                   | 低     | 中   | **已整体删除**，`AGENTS.md`/`CONTRIBUTING.md`/`docs/testing.md`/ADR-030 四处声明 |
| R6  | 冒烟覆盖不足导致"能渲染但交互坏"         | 中     | 中   | 只覆盖 6 个共享底座原语；新原语加一行，其余组合复用                              |

关于 R5 的口径：删除比冻结更干净——冻结的套件会腐烂（跑必红），却仍占着 90k 行的阅读与维护预期。
现在没有任何人会误以为它在守护什么。

---

## 7. 备选方案与最终取舍

| 方案 | 描述                                                    | 结论                                               |
| ---- | ------------------------------------------------------- | -------------------------------------------------- |
| A    | 保留全部测试，只做增量优化（缓存、`--changed`、拆 job） | 否决：墙钟仍以小时计，且门禁已红                   |
| B    | 单通道浏览器冒烟 + 重通道保留在仓库、转手动             | 曾实施，**随后被 C 取代**                          |
| C    | **单通道浏览器冒烟 + 旧套件整体删除**                   | **采纳**：仓库里只剩会被执行的测试                 |
| D    | 升级 vitest 4 + `vitest-browser-react` 2.x              | 否决：为用 latest 而升级测试框架，与"少花时间"相反 |

恢复任一层的方式（写在 `docs/testing.md` 与 ADR-030 里）：
`git log --diff-filter=D -- tests/components/<id>.test.tsx` 取回文件，连同对应 job 段在同一提交里恢复，
并说明理由。

---

## 8. 回滚

- 门禁回旧行为：`git revert` ADR-030 所在提交；或按 Git 历史恢复 `vitest.config.ts` + `.github/workflows/check.yml`。
- 恢复测试文件：`git checkout <commit> -- tests/`。
- 新通道整体移除：删 `vitest.browser.config.ts`、`tests/smoke/`、`tsconfig.src.json`，卸两个依赖。
- 源码机械改写：`git revert` 对应文件；回滚后需重跑 `pnpm registry:build`。

---

## 9. 已决策与遗留

已决策（2026-11-30）：旧套件**直接删除**；`plan` job **不保留**；`check` = 一次浏览器冒烟。

遗留一项待你定：**是否给冒烟通道加 axe**（约 +1s，换回一部分 a11y 覆盖）。当前未加，因为没有真实
用户反馈表明 a11y 是迭代期瓶颈；等它变成瓶颈再加，比现在预置更符合这次的原则。
