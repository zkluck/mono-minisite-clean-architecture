# Mono Minisite Clean Architecture

这是从 `mono-minisite` 中提炼出来的一套更干净的前端活动模板，目标不是复刻历史包袱，而是保留稳定、可复用、可持续演进的核心能力，并让你可以直接基于它开发新活动。

## 这次提取保留了什么

1. 应用壳层：统一启动入口、Provider、Layout 和 Hash 路由。
2. 配置中心：环境变量、QueryString、活动编码、Token 合并为单一配置源。
3. 鉴权能力：支持 Query、本地存储和旧平台加密 Cookie 三种 Token 来源。
4. 请求内核：统一处理 Base URL、超时、Query、JSON 解析和错误抛出。
5. 埋点能力：保留独立 Tracker 抽象，业务只面向 `track` 调用。
6. 平台桥接：集中封装 `window.platform`，避免业务层直接依赖宿主。
7. Shared 模块：迁入表单、消息、按钮、工具函数、平台 Hook、缩略图和模板字符串能力。
8. 业务模板能力：提供 `activity` 示例页、Mock 数据、Playground 和 Feature 生成脚本。

## 为什么说它更干净

- 不再把几十个历史活动接口直接堆进一个大 Service 聚合对象。
- 不再让业务页面同时关心配置、埋点、平台 API、接口细节和 UI 渲染。
- 不再把“模板脚手架逻辑”和“业务运行时逻辑”混在同一层。
- 以 `app / shared / features` 做分层，边界更清晰，方便后续继续拆分。
- 默认支持本地 Mock，即使后端接口还没准备好，也可以继续推进页面开发。

## 目录结构

```text
mono-minisite-clean-architecture
├─ docs
│  ├─ architecture.md
│  └─ old-to-new-mapping.md
├─ scripts
│  └─ create-feature.mjs
├─ src
│  ├─ app
│  │  ├─ bootstrap
│  │  ├─ layouts
│  │  ├─ providers
│  │  ├─ App.tsx
│  │  └─ router.tsx
│  ├─ features
│  │  ├─ activity
│  │  └─ playground
│  ├─ shared
│  │  ├─ auth
│  │  ├─ config
│  │  ├─ hooks
│  │  ├─ http
│  │  ├─ platform
│  │  ├─ tracking
│  │  ├─ types
│  │  ├─ ui
│  │  └─ utils
│  ├─ styles
│  └─ main.tsx
├─ .env.development
├─ .env.production
├─ index.html
├─ package.json
├─ tsconfig.json
└─ vite.config.ts
```

## 对应原仓库的抽取来源

- 脚手架与模板来源：`scripts/start-minisite.js`、`packages/vite-template-react`
- 公共配置来源：`packages/mono-core/src/config/index.ts`
- 请求基座来源：`packages/mono-core/src/service/base/*`
- 埋点能力来源：`packages/mono-core/src/lib/track.ts`
- Token 能力来源：`packages/mono-core/src/lib/token.ts`
- Cookie 解密来源：`packages/mono-core/src/lib/crypto.ts`
- 表单组件来源：`packages/mono-core/src/components/Form`、`Input`、`Label`
- 工具函数来源：`packages/mono-core/src/lib/webp.ts`、`src/utils/string-template.ts`
- 平台工具来源：`packages/vite-template-react/src/utils/index.ts`
- 业务页承载来源：`packages/up5@battlepass@2024-11-11/src/App.tsx`
- 配置驱动与代码生成思路来源：`packages/swann-template-react/scripts/*`

## 快速使用

```bash
pnpm install
pnpm dev
```

## 完整工程工具链

### 1. 发布链路

- `pnpm build:dev`：按开发环境构建。
- `pnpm build:prod`：按生产环境构建。
- `tooling/toolchain.config.json`：统一配置项目名、活动名、HTML 注入信息、CDN 参数和本地代理。
- `.env.development` / `.env.production`：控制 `VITE_BUILD_ID`、`VITE_CDN_UPLOAD`、`VITE_CDN_BASE_URL`、`VITE_DEPLOY_SYNC_HTML`。
- `NOS_ACCESS_KEY` / `NOS_ACCESS_SECRET`：只通过环境变量注入，模板里不再保留任何硬编码密钥。

构建阶段已经内置这些能力：

1. 自动注入 `title / keywords / description / blzPageConfig`。
2. 生产构建时按 `project/minisite/env/buildId` 组织静态资源目录。
3. 可选同步 HTML 到 `tooling.toolchain.config.json > deploy.htmlOutputDir`。
4. 可选上传静态资源到 NOS CDN，缺失依赖或密钥时会安全跳过。

### 2. Swagger 类型生成

- `pnpm generate:api-filter`：根据 `tooling/page.config.json > service` 生成 `tooling/api-filter.json`。
- `pnpm generate:swagger`：根据 `tooling/swagger.config.json` 生成 `src/generated/service/*`。
- `pnpm generate:service-mapper`：从生成后的 controller 文件中提取接口函数，输出 `src/generated/service/index.ts`。

关键配置文件：

- `tooling/swagger.config.json`：实际使用的 Swagger 目标配置。
- `tooling/swagger.config.example.json`：可直接参考的示例。
- `tooling/swagger-tpl/*`：已经适配当前 `shared/http` 的 Swagger EJS 模板。

### 3. 页面代码生成

- `pnpm generate:components`：根据 `tooling/page.config.json > modules` 生成 `src/generated/components/*`。
- `pnpm generate:pages`：根据 `tooling/page.config.json > container` 生成 `src/generated/pages/*`。
- `pnpm generate:toolchain`：串行执行 `api-filter + components + pages + service-mapper`。

模板目录说明：

- `tooling/page.config.json`：活动服务映射、模块装配、页面容器配置。
- `tooling/page-templates/modules/*`：模块逻辑、视图和样式模板。
- `tooling/page-templates/pages/theme/*`：页面主题样式模板。

默认已经内置一套可直接跑通的演示模板：

1. `HeroBanner`
2. `ActionPanel + ActionCard`
3. `RewardGrid + RewardCard`
4. `GeneratedActivityPage`

## 直接开发新活动的推荐流程

```bash
pnpm install
pnpm generate:api-filter
pnpm generate:components
pnpm generate:pages
pnpm dev
```

1. 修改 `tooling/toolchain.config.json`，确认 `project`、`minisite`、HTML 信息和部署目录。
2. 修改 `tooling/page.config.json`，补充你的模块、页面和服务路径。
3. 如果有 Swagger 文档，复制 `tooling/swagger.config.example.json` 的格式填写 `tooling/swagger.config.json`，再执行 `pnpm generate:swagger`。
4. 执行 `pnpm generate:service-mapper` 生成统一服务出口。
5. 将 `src/generated/pages/*` 或 `src/generated/components/*` 接入 [src/app/router.tsx](C:/Users/wb.cengkai01/Desktop/mono-minisite-clean-architecture/src/app/router.tsx) 或现有业务 Feature。
6. 如果后端接口还未就绪，先沿用 Mock 和静态模板推进 UI 开发。

## 模板后续可继续加强的方向

1. 将脚手架生成能力独立成单独工具包。
2. 为 Shared UI 增加更完整的样式令牌和设计规范。
3. 将请求层和接口类型生成进一步接到 Swagger 流程。
