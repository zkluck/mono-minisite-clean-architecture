# 架构说明

## 一、分层目标

这份架构保留原项目中最有价值的五类能力：

1. 平台运行时能力：配置、鉴权、埋点、平台桥接、请求基座。
2. 业务模块能力：活动页自己的接口、状态、组件和页面编排。
3. 应用启动能力：初始化顺序、Provider 管理、根组件承载。
4. 模板开发能力：Hash 路由、Playground、本地 Mock、Feature 生成脚本。
5. 工程扩展能力：后续可再挂接代码生成、发布流程、Swagger 类型生成。

## 二、推荐分层

### 1. `app`

只负责应用启动和装配，不承载具体业务规则。

- `bootstrap`：初始化 Tracker、全局配置、未来可扩展国际化或监控。
- `providers`：统一上下文注入。
- `layouts`：统一页面壳层和导航。
- `router.tsx`：活动模板默认的 Hash 路由入口。
- `App.tsx`：拼装页面，不直接写复杂业务逻辑。

### 2. `shared`

这里放跨专题复用的基础设施能力。

- `config`：环境变量、QueryString、统一配置对象。
- `auth`：Token 读取、登录态适配。
- `hooks`：跨业务复用的交互与平台监听 Hook。
- `http`：请求客户端、超时、错误处理。
- `tracking`：埋点抽象。
- `platform`：宿主桥接层。
- `ui`：按钮、表单、消息、加载/空态等基础交互单元。
- `utils`：模板字符串、缩略图、文本处理等纯函数能力。
- `types`：全局类型声明。

### 3. `features`

一个功能域就是一个 Feature，内部自包含。

- `model`：领域类型。
- `api`：接口调用。
- `hooks`：业务状态编排。
- `components`：页面和组件。
- `mock`：接口未联通时的本地数据兜底。

### 4. `docs`

承载架构规则、旧新映射关系和迁移说明，避免口口相传。

## 三、推荐数据流

```mermaid
flowchart LR
    A["main.tsx"] --> B["AppProvider"]
    B --> C["initApp"]
    B --> D["RouterProvider"]
    C --> E["AppConfigStore"]
    C --> F["tracker"]
    D --> G["AppLayout"]
    G --> H["ActivityPage / PlaygroundPage"]
    H --> I["useActivity / useForm / shared hooks"]
    I --> J["activityService"]
    J --> K["HttpClient / createService"]
    K --> E
    H --> L["platformBridge"]
```

## 四、从旧项目抽出来的核心原则

1. 配置单向流动：只允许从 `shared/config` 输出，不允许业务任意拼配置。
2. 宿主能力只走桥接层：业务组件不能直接依赖 `window.platform`。
3. 接口调用只走请求内核：业务 API 不再自己拼超时、Header、错误对象。
4. 埋点是横切关注点：业务只传事件和属性，不关心 SDK 生命周期。
5. Feature 自包含：页面、接口、状态、模型要尽量靠近。

## 五、这份架构当前故意没有带过来的东西

- 历史活动聚合式 Service 大对象。
- 多模板混杂在一个运行时目录里的结构。
- CDN 上传、静态 HTML 同步等发布脚本。
- Swagger 自动生成和模板高级代码生成链路。

这些能力仍然重要，但应该拆到单独工具层，而不是继续污染运行时目录。

## 六、这份模板现在已经可以直接做什么

1. 直接启动一个带首页、路由、共享模块演示页的活动模板。
2. 在没有后端接口时，通过 `VITE_ENABLE_MOCK=true` 先完成页面和状态流开发。
3. 通过 `pnpm create:feature xxx` 快速生成新的业务域目录。
4. 复用 `shared/auth`、`shared/http`、`shared/platform`、`shared/ui` 继续扩展新活动。
