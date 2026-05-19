# UI 设计规范 — 旅行足迹

## 主题色

以淡蓝色（Sky Blue）为主色调，营造清爽、宁静的旅行氛围。

| Token | 色值 | 用途 |
|-------|------|------|
| primary-50 | `#f0f9ff` | 页面背景、卡片底色 |
| primary-100 | `#e0f2fe` | 悬停态浅底 |
| primary-200 | `#bae6fd` | 选中态底色 |
| primary-300 | `#7dd3fc` | 边框、图标 |
| primary-400 | `#38bdf8` | 次要按钮悬停 |
| primary-500 | `#0ea5e9` | 主按钮、链接、强调色 |
| primary-600 | `#0284c7` | 主按钮悬停 |
| primary-700 | `#0369a1` | 标题文字 |
| primary-800 | `#075985` | 深色强调 |
| primary-900 | `#0c4a6e` | 最深色（极少使用） |

## 中性色

| 用途 | 色值 |
|------|------|
| 页面底色 | `#f9fafb` (gray-50) |
| 卡片背景 | `#ffffff` |
| 边框 | `#e5e7eb` (gray-200) |
| 次要文字 | `#6b7280` (gray-500) |
| 正文文字 | `#1f2937` (gray-800) |

## 字体

| 场景 | 字体 |
|------|------|
| 全局 | "Segoe UI", system-ui, -apple-system, sans-serif |
| 标题 | 继承全局，font-weight: bold |
| 中文 | 系统默认中文字体 |

## 间距

- 遵循 Tailwind CSS 默认间距体系（4px 基准）
- 页面内容区最大宽度：`max-w-7xl`（1280px）
- 卡片内边距：`p-6` (24px) 或 `p-8` (32px)

## 圆角

- 按钮/输入框：`rounded-md` (6px)
- 卡片：`rounded-xl` (12px)
- 地图容器：`rounded-lg` (8px)

## 阴影

- 卡片：`shadow-sm`（极淡阴影）
- 导航栏：底部 1px 边框 + 轻微阴影
