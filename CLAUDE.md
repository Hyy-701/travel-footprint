# CLAUDE.md — 旅行足迹项目指引

## 项目概述

旅行足迹是一款基于 Web 的全栈应用，用户可记录旅行地点（文字、照片、日期），在世界地图上可视化展示，并与他人分享评论。

## 标准文件路径

| 文件 | 路径 | 说明 |
|------|------|------|
| 需求规格 | [docs/requirements.md](docs/requirements.md) | 完整功能需求与非功能需求 |
| 技术栈 | [docs/tech-stack.md](docs/tech-stack.md) | 技术选型与版本 |
| 设计规范 | [docs/design-spec.md](docs/design-spec.md) | UI 主题色、字体、间距、圆角 |
| 系统架构 | [docs/architecture.md](docs/architecture.md) | 架构图、数据库设计、数据流 |
| 开发计划 | [docs/dev-plan.md](docs/dev-plan.md) | 分阶段执行步骤与状态 |
| 开发日志 | [dev-logs/](dev-logs/) | 每日开发记录 |

## 工作约定

1. **分阶段开发**：严格按 7 个阶段推进，不跨阶段混合开发
2. **每个阶段结束验证**：`npm run build` 必须无错误通过
3. **每天记录日志**：在 `dev-logs/YYYY-MM-DD.md` 中记录完成事项和待办
4. **修改前读文件**：先 Read 再 Edit/Write，确保上下文正确
5. **保持构建通过**：每次修改后立即验证 `npm run build`

## 技术约束

- React 函数组件 + Hooks，不使用 class 组件
- TypeScript 严格模式，所有组件和函数有类型定义
- Tailwind CSS class 做样式，不手写 CSS 文件（除全局变量和主题）
- 每个文件不超过 300 行，超出时拆分组件
- 使用 `@tailwindcss/vite` 插件（Tailwind CSS v4）

## 常用命令

```bash
# 设置环境变量（每次新终端需要）
export PATH="/c/Program Files/nodejs:$PATH"

# 开发服务器
npm run dev

# 构建验证
npm run build
```

## 项目结构

```
src/
├── components/   # 可复用 UI 组件
├── pages/        # 页面级组件（对应路由）
├── hooks/        # 自定义 Hooks
└── lib/          # 工具库（Supabase 客户端等）
```

## Supabase 配置

环境变量在 `.env` 文件中：
- `VITE_SUPABASE_URL` — Supabase 项目 URL
- `VITE_SUPABASE_ANON_KEY` — Supabase 匿名密钥（公开）

注意：`.env` 不可提交到 Git。真实密钥在阶段 2 配置。
