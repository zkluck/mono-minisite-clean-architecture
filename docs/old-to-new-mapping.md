# 旧仓库到新架构映射

| 旧位置 | 新位置 | 说明 |
| --- | --- | --- |
| `packages/mono-core/src/config/index.ts` | `src/shared/config/*` | 统一配置入口 |
| `packages/mono-core/src/lib/token.ts` | `src/shared/auth/token.ts` | Token 获取逻辑 |
| `packages/mono-core/src/lib/crypto.ts` | `src/shared/auth/crypto.ts` | Cookie 解密能力 |
| `packages/mono-core/src/lib/track.ts` | `src/shared/tracking/tracker.ts` | 埋点抽象层 |
| `packages/mono-core/src/lib/webp.ts` | `src/shared/utils/thumbnail.ts` | NOS 图片缩略图处理 |
| `packages/mono-core/src/utils/string-template.ts` | `src/shared/utils/stringTemplate.ts` | 文案与链接模板拼装 |
| `packages/mono-core/src/service/base/*` | `src/shared/http/*` | 请求基座 |
| `packages/mono-core/src/components/Form/*` | `src/shared/ui/form/*` | 表单基础组件 |
| `packages/vite-template-react/src/utils/index.ts` | `src/shared/platform/*`、`src/shared/hooks/*` | 平台工具与监听 Hook |
| `packages/up5@battlepass@2024-11-11/src/service/*` | `src/features/activity/api/*` | Feature 内 API |
| `packages/up5@battlepass@2024-11-11/src/App.tsx` | `src/features/activity/components/ActivityPage.tsx` | 页面主编排 |
| `packages/vite-template-react/src/*` | `src/app/*` | 新模板运行时壳层 |

## 重组后的收益

1. 公共能力边界更清晰，旧 `mono-core` 被拆成真正按职责划分的 `shared` 模块。
2. 新活动可以直接基于模板起步，不需要先理解历史活动堆叠出来的大对象结构。
3. Shared UI、平台桥接和请求层都可以单独测试或 Mock。
4. 未来接入 Swagger、脚手架生成和发布流程时，会更容易落到清晰的位置。
