# DSH 兼容与验证边界

核对日期：2026-12-19。npm 发布版 `dsh-tokenfree@0.2.0` 及 GitHub v0.2.0 仍仅支持原 DSH `0.2.1-rc.3`。新增兼容属于 Git main，未发布新版本或标签。

## 当前渠道与兼容验证（2026-12-19）

CLI npm `latest` 升至已通过 2026-12-18 验收的 `0.3.0-rc.4`，与 `next` 一致，`alpha` 为 `0.3.0-alpha.1`。store 独立为 `latest=0.1.2-alpha.2`、`next=0.3.0-rc.4`、`alpha=0.3.0-alpha.1`。主分支默认安装改用 `0.3.0-rc.4`，保留 `0.3.0-rc.3` 回退。运行时证据日期仍为 2026-12-18。

## 历史渠道与兼容验证（2026-12-18）

CLI npm 独立为 `latest=0.3.0-rc.3`、`next=0.3.0-rc.4`、`alpha=0.3.0-alpha.1`。store 独立为 `latest=0.1.2-alpha.2`、`next=0.3.0-rc.4`、`alpha=0.3.0-alpha.1`。 官方 tag 固定源码 `22a53e17f6b4c38096bfa655da76c46f2f9887b3`，保留此前 17 个宿主。开发 SDK 为 0.3.0-rc.4，搭配 Cordis 4.2.1 与 Loader、Group、Include 1.2.1。将 SDK 的 session projection cache 开发依赖固定到同版，避免 pnpm 自动选取旧 alpha peer。默认安装保留 `0.3.0-rc.3`，两个候选版本均需要 Node `^24.22.3 || >=26.13.1`。[官方发布](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.3.0-rc.4)

冻结安装、类型检查、130 项离线测试、构建、生产依赖审计及实际 tarball 检查通过。离线测试覆盖流式、取消/恢复、工具调用、会话隔离和合成 C/B 的压缩与 checkpoint。固定源码构建通过 11 项任务。同一包在固定源码和实发 CLI 均通过隔离 Web 配置组合和 headless 原生挂载，确认自动策略与零模型调用。真实账号自然达到 50% 的自动压缩和 Chrome 登录仍待实测。

首轮离线验证发现压缩提示词断言的版本清单漏列 rc.4。补齐后仍检查原生摘要范围、checkpoint 与新 chat 承接。

## 历史渠道与兼容验证（2026-12-17）

CLI npm 为 `latest=next=0.3.0-rc.3`、`alpha=0.3.0-alpha.1`。store 独立为 `latest=0.1.2-alpha.2`、`next=0.3.0-rc.3`、`alpha=0.3.0-alpha.1`。 官方 tag 固定源码 `181d6850adc0aee018af2e4d66def7f42f23e3be`，保留此前 16 个宿主。开发 SDK 为 0.3.0-rc.3，搭配 Cordis 4.2.1 与 Loader、Group、Include 1.2.1。默认宿主需要 Node `^24.22.3 || >=26.13.1`。[官方发布](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.3.0-rc.3)

冻结安装、类型检查、130 项离线测试、构建、生产依赖审计和实际 tarball 检查通过。离线测试覆盖流式、取消、恢复、工具调用、会话隔离和合成计量触发的原生 checkpoint。固定源码构建通过 11 项任务。同一包在固定源码和实发 npm CLI 上通过隔离 Web 组合及 headless 原生挂载，确认提供方、模型、TokenFreeCompactionEngine、自动策略和零模型调用。真实账号自然达到 50% 的自动压缩、真实模型与 Chrome 登录仍待实测。

Linux CI 首轮的诊断隔离用例触发测试内的 2 秒取消。用例改用外层截止时间，仍要求 B 在 A 日志恢复前完成。

## 2026-12-16 Cordis 安装兼容

全新安装 DSH 0.3.0-rc.2 时，CLI 解析 Cordis 4.2.1、Cosmokit 1.10.1、Schemastery 3.20.1，以及 Loader、Group、Include 1.2.1。主分支 tarball 在该 CLI 上通过隔离 Web 组合与 headless 原生挂载。将原 tarball 与 Cordis 4.2.1 放入同一个 npm 项目时会返回 ERESOLVE。TokenFree 将 Cordis 4.2.1 加入 peer，保留精确源码宿主和开发 SDK 的 4.2.0 锁定。

## 历史渠道与兼容验证（2026-12-15）

CLI npm 为 `latest=next=0.3.0-rc.2`、`alpha=0.3.0-alpha.1`。store 独立为 `latest=0.1.2-alpha.2`、`next=0.3.0-rc.2`、`alpha=0.3.0-alpha.1`。 官方 tag 固定源码为 `3c8592f5417a5cb74e52832ac656260f3a3b58ee`，保留此前 15 个宿主。开发 SDK 为 0.3.0-rc.2，搭配 Cordis 4.2.0 与 Loader、Group、Include 1.2.0。新默认宿主需要 Node `^24.22.3 || >=26.13.1`，0.2.2-rc.5 仍可回退。[官方发布](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.3.0-rc.2)

冻结安装、类型检查、130 项离线测试、构建、生产依赖审计和实际 tarball 检查通过。离线测试覆盖流式、取消、恢复、工具调用、会话隔离和合成计量触发的原生 checkpoint。固定源码构建通过 11 项任务。同一包在固定源码和实发 npm CLI 上通过隔离 Web 组合及 headless 原生挂载，确认提供方、模型、TokenFreeCompactionEngine、自动策略和零模型调用。真实账号自然达到 50% 的自动压缩、真实模型与 Chrome 登录仍待实测。

## 历史渠道与兼容验证（2026-12-13）

CLI npm 为 `latest=0.2.2-rc.5`、`next=0.3.0-rc.1`、`alpha=0.3.0-alpha.1`。store 的独立标签为 `latest=0.1.2-alpha.2`、`next=0.3.0-rc.1`、`alpha=0.3.0-alpha.1`。 官方源码固定为 `bb6cdc38265d7e445b9ae6e18ff025cc918a9b87`，保留此前 14 个宿主。开发 SDK 为 0.3.0-rc.1，搭配 Cordis 4.2.0 与 Loader、Group、Include 1.2.0。宿主需要 Node `^24.22.3 || >=26.13.1`。[官方发布](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.3.0-rc.1)

冻结安装、类型检查、130 项离线测试、构建、生产依赖审计和实际 tarball 检查通过。离线测试覆盖流式、取消、恢复、工具调用、会话隔离和合成计量触发的原生 checkpoint。固定源码构建通过 11 项任务。同一包在固定源码和实发 npm CLI 上通过隔离 Web 组合及 headless 原生挂载，确认提供方、模型、TokenFreeCompactionEngine、自动策略和零模型调用。 自然达到 50% 的真实账号自动压缩、真实模型与 Chrome 登录仍待实测。

## 历史渠道与兼容验证（2026-12-12）

CLI npm 为 `latest=next=0.2.2-rc.5`、`alpha=0.3.0-alpha.1`。store 独立为 `latest=0.1.2-alpha.2`、`next=0.2.2-rc.5`、`alpha=0.3.0-alpha.1`。官方源码固定在 `741a7ae1a55f760398cf93ae3fd9dbd97cb07e90`，保留此前 13 个宿主。开发 SDK 为 0.3.0-alpha.1，搭配 Cordis 4.2.0-alpha.4 与 Loader、Group、Include 1.2.0-alpha.4。宿主需要 Node `^24.22.3 || >=26.13.1`。[官方发布](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.3.0-alpha.1)

裸 SDK 测试由原生 AgentLoop 注册工厂，隔离宿主探针通过公开的 `ctx.agents.create()` 创建 Agent。冻结安装、类型、130 项离线测试、构建、生产依赖审计和 tarball 检查通过，覆盖流式、取消、恢复、工具调用、会话隔离与合成计量触发的原生 checkpoint。固定源码构建 11/11。同一包在固定源码和实发 npm CLI 均通过隔离 Web 组合及 headless 原生挂载，确认提供方、模型、压缩引擎、自动策略及零模型调用。真实账号自然达到 50% 后的压缩、登录与真实模型仍待实测。

## 历史渠道与兼容验证（2026-12-06）

CLI npm 的 `latest=next=0.2.2-rc.5`、`alpha=0.2.3-alpha.4`。store 的 `latest=0.1.2-alpha.2`、`next=0.2.2-rc.5`、`alpha=0.2.3-alpha.4`。固定官方 [alpha.4](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.2.3-alpha.4) 源码 `da0d9842537f4ce472691d53ad9467eaa5a0b0a8`，保留全部 12 个旧宿主。默认仍固定 rc.5。开发 SDK 为 alpha.4，搭配 Cordis 4.2.0-alpha.3、Loader / Group / Include 1.2.0-alpha.3。alpha.4 需要 Node `^24.22.3 || >=26.13.1`。

裸 SDK 测试改用官方 Session Store 和 Session Data 插件，保留旧宿主的 SessionStore 路径。50% 用例按官方更新的摘要指令验收，继续核对精确压缩范围、工具执行、会话隔离及 checkpoint。冻结安装、类型、130 项离线测试、构建、生产依赖审计和真实 tarball 检查通过。固定源构建 10/10；同一 tarball 在固定源及实发 npm CLI 均通过隔离 Web 组合与 headless 原生挂载，确认 TokenFree 提供方、web-default、TokenFreeCompactionEngine、auto=true 和零模型调用。真实账号自然达到 50%、真实模型及 Chrome 登录仍未实测。

## 历史渠道与兼容验证（2026-11-29）

CLI npm `latest=next=0.2.2-rc.5`、`alpha=0.2.3-alpha.3`；store 独立为 `latest=0.1.2-alpha.2`、`next=0.2.2-rc.5`、`alpha=0.2.3-alpha.3`。新增官方固定源码 `841f76d3c51966375ebed9b25512ebce4ac02079`，保留全部十一个旧宿主与 SHA，默认仍固定 rc.5。开发 SDK 协调 alpha.3、Cordis 4.2.0-alpha.2、Loader / Group / Include 1.2.0-alpha.2；React 19.3.1 / types 19.3 用于开发，React 18 peer 保留，浏览器运行时继续由宿主提供 React。alpha.2 与 alpha.3 均需 Node `^24.22.3 || >=26.13.1`，本轮用隔离 Node 24.22.3。

工具目录按新公开 getAll 接口读取 Agent 选中的根注册表，旧宿主继续使用 scoped schemas；退役根不会降级到其他根或泄露另一会话的工具。工具执行、审批、历史、checkpoint 和压缩事务仍交给 DSH。裸 SDK 夹具挂载官方 Native 注册表并使用公开 per-call pipeline，不在插件内安装或复制执行器。客户端 ref 显式保留 undefined 初值，兼容 React 18/19。首轮新版 SDK 的旧 schemas 与无初值 ref 类型失败均已修复。

发布 SDK 冻结安装、类型、130 项离线检查（新增 Agent 根选择、隔离及退役拒绝回归）、构建、生产依赖审计（零漏洞）、实际包通过。129 项既有用例另以固定 rc.5 的 SDK 与 React 18 回归；该隔离夹具首轮缺源码及 React 测试依赖，补齐后仅复验受影响的 UI 用例。原生流式、取消/恢复、工具变更拦截、会话隔离及合成官网 C/B 的 50% 压缩/checkpoint 继续通过。固定 alpha.3 源码 frozen install、build 10/10，以及同包 Web 配置组合 / headless 原生挂载通过；实际 npm alpha.3 CLI 同包挂载亦通过，确认提供方、web-default、TokenFreeCompactionEngine、auto=true、retainTokens=0 / compactionRetries=0、零模型调用。headless 探针的 preset 为 null，完整标准预设自动接线由离线 SDK 用例单独覆盖。

CI 配置覆盖 12 个固定源码宿主及三组平台/Node 检查；当前提交 / main CI、完整 SHA 安装和包比对随 PR 保存。npm 0.2.0 / GitHub v0.2.0 仍限原 DSH 0.2.1-rc.3，未新发布。真实账号自然达到 50%、Chrome 登录、真实模型及三端完整功能组合仍待验收；不把无密钥挂载作为真实压缩完成。alpha.1 仍排除，历史证据日期保留。

## 历史渠道与兼容验证（2026-11-23）

CLI npm `latest=next=0.2.2-rc.5`、`alpha=0.2.3-alpha.2`；store 独立为 `latest=0.1.2-alpha.2`、`next=0.2.2-rc.5`、`alpha=0.2.3-alpha.2`。默认 Git 安装继续固定 rc.5；新增 alpha.2，保留全部十个旧宿主与精确 SHA。

开发 SDK 固定 0.2.3-alpha.2，协调 Cordis 4.2.0-alpha.1、Loader / Group / Include 1.2.0-alpha.1，补齐已支持 rc 宿主使用的 Cordis 4.1.0 peer。alpha.2 官方要求 `^24.22.3 || >=26.13.1`，本轮在隔离 Node 24.22.3 下验证，未切换个人运行时。

冻结安装、类型、129 项离线检查、构建、生产依赖审计与实际 tarball 检查通过。alpha.2 精确源码 frozen install、完整 build 10/10 门禁通过，同包 Web 配置组合 / headless 原生挂载通过。另在实际 npm alpha.2 CLI 验证同包原生挂载，确认提供方、web-default、TokenFreeCompactionEngine、auto=true、retainTokens=0 / compactionRetries=0、零模型调用。流式、取消/恢复、工具、会话隔离和合成 C/B 压缩/checkpoint 沿用原离线组合，生产源码和测试不变。

当前提交 / main 的 14 项完整 CI、完整 SHA 安装和产物核对随 PR 保存。npm 0.2.0 / GitHub v0.2.0 仍限原 DSH 0.2.1-rc.3，未新发布。隔离原生挂载不等于 Chrome 登录、真实模型或自然达到 50% 的真实账号压缩，这些范围仍待验收。旧证据保留原日期。

### 未纳入支持：0.2.3-alpha.1

官方源码固定 `d98f5d68519215da48f3002da2cb9c9d2068d81d`。原始发布 SDK 搭配所声明的 Cordis 4.1.0 / Loader 1.1.0 时，typert-protocol 访问未导出的 Context.root，离线检查失败；实际 npm CLI 更在加载 app-boot 时因 Loader 未导出 EntryValidationError 而无法执行插件命令。

原候选包在精确源码上的隔离原生挂载通过，但该源码包含不同于 npm 同版本 vendor 的实现，不替代发行包验收。alpha.1 已从最终引擎、peer、宿主清单和 CI 排除；保留该失败和源码探测作为问题排查记录。alpha.2 的协调 vendor 与实际 npm 原生挂载通过。

### 2026-11-19 rc.5 渠道与兼容证据

[官方 0.2.2-rc.5](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.2.2-rc.5) 固定源码 `9c2670d3bce5275e0d1610272958121af87787bb`。CLI 独立核对为 latest=0.2.2-rc.1、next=0.2.2-rc.5、alpha=0.2.2-alpha.3；store 自身为 latest=0.1.2-alpha.2、next=0.2.2-rc.5、alpha=0.2.2-alpha.3。开发 SDK 固定 rc.5，默认安装固定 rc.1。 保留九个旧宿主。搜索策略维持关闭，未接管或重新实现 DSH 工具执行与压缩事务。npm 0.2.0 的支持范围仍为 DSH 0.2.1-rc.3。

### 2026-11-18 rc.4 渠道与兼容证据

[官方 rc.4](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.2.2-rc.4) 固定源码 `3f321d32bfe382212a8ed8785c1d47a5a300aa23`。CLI npm latest 为 rc.1，next 为 rc.4，alpha 为 alpha.3。store 自身的 latest 为 0.1.2-alpha.2，next 为 rc.4，alpha 为 alpha.3。开发 SDK 固定 rc.4，默认安装固定 rc.1。 保留全部八个旧宿主。npm 0.2.0 的支持范围仍为 DSH 0.2.1-rc.3。

### 2026-11-14 rc.3 渠道与兼容证据

[官方 rc.3](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.2.2-rc.3) 固定源码 `38a6a5c965aa99ab525161efb7cc5cf1fe62fced`。CLI npm latest 为 rc.1，next 为 rc.3，alpha 为 alpha.3。store 的独立 latest 为 0.1.2-alpha.2，next 为 rc.3。开发 SDK 固定 rc.3，默认安装固定 rc.1，保留全部七个旧宿主。npm 0.2.0 的支持范围仍为 DSH 0.2.1-rc.3。

### 2026-11-13 rc.2 渠道与兼容证据

[官方 rc.2](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.2.2-rc.2) 固定源码 `ddac96760b6edf8fa0fe17cbdcf0b512f4c12b2c`。CLI npm latest 固定 rc.1，next 固定 rc.2，alpha 固定 alpha.3；store 的独立 latest 仍为 0.1.2-alpha.2，next 为 rc.2。新增 rc.2 并保留全部六个既有宿主。

协调 rc.2 SDK 与 Cordis 4.1.0 / Loader 1.1.0，显式固定开发所需的间接 peer，防止锁文件混入旧版 SDK。rc.2 收窄 LlmError 构造器的错误码类型；适配器和 CLI 通过新版公开失败转换或旧宿主构造器保留原错误码。原生工具、压缩、计量和会话逻辑沿用既有实现。证据范围见[验证记录](VALIDATION.md)。

### 历史渠道记录（2026-11-06）

CLI npm `latest=next=0.2.2-rc.1`、`alpha=0.2.2-alpha.3`；store 独立 `latest=0.1.2-alpha.2`、`next=0.2.2-rc.1`、`alpha=0.2.2-alpha.3`。只有 CLI latest 从 rc.5 升至已验证的 rc.1，其余四十组已跟踪标签不变；别名与固定 rc.1 的 tarball/integrity 一致，官方 SHA 仍为 `66491b05e3f05ad35bcdd4f6cd7ed26041d9e3db`。

默认 main 安装固定 rc.1（Node >=24.9），保留 rc.5 回退及全部六个宿主；npm 0.2.0 仍只承诺原 rc.3 范围。生产源码、测试、SDK、锁文件、引擎、清单与 CI 均不改。冻结安装、兼容一致性、构建、实际包检查、当前提交/main CI、完整 SHA 安装与产物比对随 PR 保存。本地 129 项检查、固定源码及同包原生挂载证据保留 2026-11-05 日期，不重复完整本地测试，不新增真实账号或自然 50% 验收，也不发布新版本或标签。

## main 已验证宿主

| DSH | 官方精确源码 SHA | 本轮验证 |
| --- | --- | --- |
| 0.2.1-rc.3 | `1f81c047fc48fa190a683e469daa699857e9afe8` | 保留原支持；协调 SDK 全量检查、同一包的隔离 web 配置与 headless 原生挂载 |
| 0.2.1-rc.4 | `504a01a9578abc2c6f1fb896b1dc322c9fe24f66` | 协调 SDK 全量检查、同一包的隔离 web 配置与 headless 原生挂载 |
| 0.2.1-rc.5 | `b830ec950faba0a46dda564be3e2d854afed94f1` | 协调 rc.5 SDK 全量检查、同一 alpha.2 构建包的隔离 web 配置与 headless 原生挂载 |
| 0.2.2-alpha.2 | `f3803c96974ad4a94195fb97e5c637e9c2a3afe3` | 协调 SDK 全量检查、同一包的隔离 web 配置与 headless 原生挂载；宿主要求 Node >=24.9 |
| 0.2.2-alpha.3 | `05b1cae8db6e674c5685101494d4eec24652424a` | 协调 SDK、129 项检查、同一包隔离 web 组合与 headless 原生挂载；Node >=24.9 |
| 0.2.2-rc.1 | `66491b05e3f05ad35bcdd4f6cd7ed26041d9e3db` | 协调 SDK、129 项检查、同一包隔离 web 组合与 headless 原生挂载；Node >=24.9 |
| 0.2.2-rc.2 | `ddac96760b6edf8fa0fe17cbdcf0b512f4c12b2c` | 协调 SDK、129 项检查、同一包隔离 web 组合与 headless 原生挂载；Node >=24.9 |
| 0.2.2-rc.3 | `38a6a5c965aa99ab525161efb7cc5cf1fe62fced` | 协调 SDK、129 项检查、同一包隔离 web 组合与 headless 原生挂载；Node >=24.9 |
| 0.2.2-rc.4 | `3f321d32bfe382212a8ed8785c1d47a5a300aa23` | 协调 SDK、129 项检查、同一包隔离 web 组合与 headless 原生挂载；Node >=24.9 |
| 0.2.2-rc.5 | `9c2670d3bce5275e0d1610272958121af87787bb` | 协调 SDK、129 项检查、同一包隔离 web 组合与 headless 原生挂载；Node >=24.9 |
| 0.2.3-alpha.2 | `4b399c39a6d1479cd84ca591b4d7c88e24d38a96` | 协调发布 SDK、129 项检查、同包隔离 Web 组合 / headless 原生挂载；Node ^24.22.3 或 >=26.13.1 |
| 0.2.3-alpha.3 | `841f76d3c51966375ebed9b25512ebce4ac02079` | 协调发布 SDK、130 项检查、同包隔离 Web 组合 / headless 原生挂载；Node ^24.22.3 或 >=26.13.1 |
| 0.2.3-alpha.4 | `da0d9842537f4ce472691d53ad9467eaa5a0b0a8` | 协调发布 SDK、130 项离线检查、同包隔离 Web 组合 / headless 原生挂载；Node ^24.22.3 或 >=26.13.1 |
| 0.3.0-alpha.1 | `741a7ae1a55f760398cf93ae3fd9dbd97cb07e90` | 协调发布 SDK、130 项离线检查、同包隔离 Web 组合 / headless 原生挂载；Node ^24.22.3 或 >=26.13.1 |
| 0.3.0-rc.1 | `bb6cdc38265d7e445b9ae6e18ff025cc918a9b87` | 协调发布 SDK、130 项离线检查、同包隔离 Web 组合 / headless 原生挂载；Node ^24.22.3 或 >=26.13.1 |
| 0.3.0-rc.2 | `3c8592f5417a5cb74e52832ac656260f3a3b58ee` | 协调发布 SDK、130 项离线检查、同包隔离 Web 组合 / headless 原生挂载；Node ^24.22.3 或 >=26.13.1 |
| 0.3.0-rc.3 | `181d6850adc0aee018af2e4d66def7f42f23e3be` | 协调发布 SDK、130 项离线检查、同包隔离 Web 组合 / headless 原生挂载；Node ^24.22.3 或 >=26.13.1 |
| 0.3.0-rc.4 | `22a53e17f6b4c38096bfa655da76c46f2f9887b3` | 协调发布 SDK、130 项离线检查、同包隔离 Web 组合 / headless 原生挂载；Node ^24.22.3 或 >=26.13.1 |

2026-10-30 三个发布 SDK profile 均完成干净安装、frozen install、构建、类型、129 项检查与实际包校验。开发依赖固定 alpha.2，重新解析锁文件避免混入旧 SDK；peer 与 engines 保留 rc.3 并显式追加 rc.4 / alpha.2。共享清单、CI 精确源码 SHA、引擎与开发依赖由兼容一致性门禁核对。

alpha.2 移除了旧的 ModelSelectionProjection 类型导出；客户端从公开 projection 接口直接推导类型，无运行时行为变更。alpha.2 将工具执行器拆为独立插件，并把 tools.execute 改为批次入口：仅更新裸 SDK 测试装配及直接调用夹具，使用官方原生 executor / pipeline；真实宿主仍由其官方组合提供执行器，不在 TokenFree 中复制或接管工具执行。原生工具等待审批、目录变化、嵌套父令牌、取消与卸载拒绝的原断言继续通过。

2026-10-30，同一 alpha.2 构建包在当时三个精确源码宿主各安装到独立 web / headless profile。web 只检查组合配置；headless 禁用任务 runner，以真实原生宿主探针确认提供方、固定模型、TokenFreeCompactionEngine、auto=true 及 retainTokens=0 / compactionRetries=0 策略。探针使用全新临时账号路径，禁止 fetch 和模型调用。全量测试另以合成网页夹具覆盖原生 50% 压缩、checkpoint、新 chat 承接、流式、停止/恢复、工具与会话隔离。CI 对发布依赖的 Node 22/24、Linux/macOS 及四个固定源码宿主运行；当前提交 / main CI、不可变安装和产物核对链接随 PR 保存。

这不是新的真实账号、自然达到 50% 门槛、Chrome 登录、Desktop 或完整官网组合验收；历史真实样本保持各自原版本与日期。不修改用户账号、个人配置或日常宿主。

## 2026-11-05 0.2.2-rc.1

官方 rc.1 于 2026-11-04 13:07:14 UTC 发布，固定源码 `66491b05e3f05ad35bcdd4f6cd7ed26041d9e3db`。CLI npm `latest=0.2.1-rc.5`、`next=0.2.2-rc.1`、`alpha=0.2.2-alpha.3`；相关 SDK 标签独立核对。开发 SDK 协调至 rc.1、Cordis 4.1.0 / Loader 1.1.0；引擎、peer、共享清单、CI 与锁文件追加第六宿主，保留五个旧版本及 SHA。与 alpha.3 的官方源码差异全部为 387 处版本清单，本轮仍独立构建、安装与验收。

冻结安装、类型、129 项检查、生产依赖审计、构建与实际包通过。固定源码冻结安装和完整构建 10/10 门禁通过，同一发布依赖构建 tarball 在新宿主通过隔离 web 配置组合与 headless 原生挂载，确认提供方、固定模型、TokenFreeCompactionEngine、auto=true、retainTokens=0 / compactionRetries=0，零网络 / 模型调用。headless 确认 Agent 作用域接线，完整标准预设自动接线另由 SDK 合成夹具验证。生产源码和测试不变；35 个 JavaScript 产物中 33 个与 M42 字节相同，两份 TypeRT 各只差一行依赖路径注释。

六个精确源码宿主 CI 安装同一份 tarball；当前提交 / main 的九项 CI、完整 SHA 安装及产物核对随 PR 保存。旧宿主本地证据保留原日期，不重写为本轮真实通过。没有真实账号、Chrome 登录、自然达到 50% 或 Web UI 新验收；npm 0.2.0 及 GitHub v0.2.0 仍限原 rc.3 范围，没有新发布或标签。

```sh
# Verified next; Node >=24.9. Replace main with a verified merge SHA for an immutable install.
npx @deepseek-ai/dsh@0.2.2-rc.1 plugin --profile web add github:yuezengwu/dsh-tokenfree#main
```

## 2026-11-04 alpha.3

官方 alpha.3 于 2026-11-03 07:56:48 UTC 发布，精确 SHA 见上表。开发 SDK 协调至 alpha.3，Cordis 4.0.6-alpha.2、Loader 1.0.7-alpha.2；引擎、peer、清单、CI、锁文件追加 alpha.3，保留四个已支持宿主。冻结安装、类型、129 项检查、生产依赖审计、构建、实际包校验通过。核心生成、流式、取消/恢复、工具、会话隔离及原生 50%/checkpoint 组合继续使用既有合成夹具，无生产源码变更。

同一 alpha.3 构建 tarball 在固定 alpha.3 源码上通过 web 配置组合及真实 headless 提供方、模型、TokenFreeCompactionEngine、auto=true / 策略挂载，零网络和模型请求。headless 探针确认 Agent 作用域的原生压缩，不冒充有完整标准预设服务；标准预设自动接线由 SDK 合成夹具另验收。五个源码宿主 CI 安装同一份包，当前提交/main、固定 SHA 安装和产物核对随 PR 保存。其余四个宿主的本地证据保持原日期；没有真实账号、自然50%或 Web UI 新验收。

CLI npm `latest=next=0.2.1-rc.5`、`alpha=0.2.2-alpha.3`，SDK 标签各自独立。新增兼容只属于 main，npm 0.2.0 仍仅承诺 rc.3，未创建新发布或标签。

## 2026-10-31 rc.5（历史）

2026-10-31 历史记录：CLI npm `latest=next=0.2.1-rc.5`，`alpha=0.2.2-alpha.2`；各 SDK 标签独立。官方 rc.5 tag / Release 已于 2026-10-30 02:12:26 UTC 补齐，精确源码见上表。2026-10-31 保留 rc.3、rc.4、alpha.2，追加 rc.5；开发依赖保留 alpha.2，rc.5 的 Cordis 4.0.5 / loader 1.0.6 协调 SDK 在独立干净 profile 完成冻结安装、类型、129 项检查与实际包检查。rc.5 未拆出原生工具执行器，测试沿清单使用旧宿主组合。

rc.5 只调整思考展示，TokenFree 不消费变更的 Slot；本轮无业务源码、协议、压缩或工具执行变动。固定源码完成冻结安装与完整构建，同一 alpha.2 构建 tarball 在 rc.5 进行 web 组合配置及 headless 原生提供方、模型、压缩 auto/策略挂载验证，禁止网络及模型调用。四个精确源码宿主纳入 CI；当前提交 / main CI、不可变安装与产物比对随 PR 保存。之前三个宿主的本地测试保持 2026-10-30 日期。

这不补充真实账号或自然 50% 压缩验收，不改变 npm 0.2.0 的 rc.3 支持范围。

## main 安装（2026-12-19）

使用新增兼容需安装 Git main；旧 npm 0.2.0 仍按 README 搭配原 rc.3。默认固定 0.3.0-rc.4，需要 Node ^24.22.3 或 >=26.13.1。

```sh
npx @deepseek-ai/dsh@0.3.0-rc.4 plugin --profile web add github:yuezengwu/dsh-tokenfree#main
npx @deepseek-ai/dsh@0.3.0-rc.4 --profile web
```

DSH 0.3.0-rc.3 继续作为同一 Node.js 范围内的回退版本。

```sh
npx @deepseek-ai/dsh@0.3.0-rc.3 plugin --profile web add github:yuezengwu/dsh-tokenfree#main
npx @deepseek-ai/dsh@0.3.0-rc.3 --profile web
```

DSH 0.3.0-rc.2 继续作为回退版本。

```sh
npx @deepseek-ai/dsh@0.3.0-rc.2 plugin --profile web add github:yuezengwu/dsh-tokenfree#main
npx @deepseek-ai/dsh@0.3.0-rc.2 --profile web
```

Node >=24.9 的旧环境仍可回退到 DSH 0.2.2-rc.5。

```sh
npx @deepseek-ai/dsh@0.2.2-rc.5 plugin --profile web add github:yuezengwu/dsh-tokenfree#main
npx @deepseek-ai/dsh@0.2.2-rc.5 --profile web
```

0.2.2-rc.1 保留回退，需要 Node >=24.9。

```sh
npx @deepseek-ai/dsh@0.2.2-rc.1 plugin --profile web add github:yuezengwu/dsh-tokenfree#main
npx @deepseek-ai/dsh@0.2.2-rc.1 --profile web
```

保留先前默认版 0.2.1-rc.5 回退：

```sh
npx @deepseek-ai/dsh@0.2.1-rc.5 plugin --profile web add github:yuezengwu/dsh-tokenfree#main
npx @deepseek-ai/dsh@0.2.1-rc.5 --profile web
```

alpha.3 同样固定 CLI 版本并满足 Node >=24.9；alpha.2 保留支持：

```sh
npx @deepseek-ai/dsh@0.2.2-alpha.3 plugin --profile web add github:yuezengwu/dsh-tokenfree#main
npx @deepseek-ai/dsh@0.2.2-alpha.3 --profile web
```

DSH 0.3.0-rc.1 保留回退，需要 Node ^24.22.3 或 >=26.13.1。

```sh
npx @deepseek-ai/dsh@0.3.0-rc.1 plugin --profile web add github:yuezengwu/dsh-tokenfree#main
npx @deepseek-ai/dsh@0.3.0-rc.1 --profile web
```

当前 alpha 固定 0.3.0-alpha.1，需 Node 24.22.3+（24.x）或 26.13.1+；全部既有旧 alpha 保留支持；0.2.3-alpha.1 未纳入支持：

```sh
npx @deepseek-ai/dsh@0.3.0-alpha.1 plugin --profile web add github:yuezengwu/dsh-tokenfree#main
npx @deepseek-ai/dsh@0.3.0-alpha.1 --profile web
```

Git 依赖通过 prepare 构建；无新 npm 发布或 tag。审计安装使用 PR 中提供的完整不可变提交 SHA，避免 main 后续移动。
