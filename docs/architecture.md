# 系统架构文档 — 旅行足迹

## 架构总览

```
┌──────────────────────────────────────┐
│         用户浏览器（Web App）          │
│  ┌────────────────────────────────┐  │
│  │  React SPA (Vercel 托管)        │  │
│  │  ┌──────┐ ┌──────┐ ┌────────┐  │  │
│  │  │ 路由  │ │ 状态  │ │ Leaflet│  │  │
│  │  │      │ │ Hooks │ │  地图   │  │  │
│  │  └──────┘ └──────┘ └────────┘  │  │
│  └──────────────┬─────────────────┘  │
└─────────────────┼────────────────────┘
                  │ HTTPS
┌─────────────────┼────────────────────┐
│          Supabase 云服务              │
│  ┌──────────┐ ┌──────┐ ┌──────────┐ │
│  │   Auth   │ │  DB  │ │  Storage │ │
│  │ (认证)    │ │      │ │  (照片)   │ │
│  └──────────┘ └──────┘ └──────────┘ │
└──────────────────────────────────────┘
                  │
┌─────────────────┼────────────────────┐
│          外部 API                     │
│  ┌──────────────────────────────┐    │
│  │  Nominatim (地理编码/搜索)     │    │
│  └──────────────────────────────┘    │
└──────────────────────────────────────┘
```

## 数据库设计

### 表：profiles
| 列 | 类型 | 说明 |
|----|------|------|
| id | uuid (PK) | 关联 auth.users |
| username | text | 用户昵称 |
| avatar_url | text | 头像 URL |
| created_at | timestamptz | 创建时间 |

### 表：travel_records
| 列 | 类型 | 说明 |
|----|------|------|
| id | bigint (PK) | 自增 ID |
| user_id | uuid (FK) | 所属用户 |
| place_name | text | 地名 |
| lat | float8 | 纬度 |
| lng | float8 | 经度 |
| description | text | 文字描述 |
| visit_date | date | 旅行日期 |
| photos | text[] | 照片 URL 数组 |
| created_at | timestamptz | 创建时间 |

### 表：comments
| 列 | 类型 | 说明 |
|----|------|------|
| id | bigint (PK) | 自增 ID |
| travel_record_id | bigint (FK) | 关联旅行记录 |
| user_id | uuid (FK) | 评论用户 |
| content | text | 评论内容 |
| created_at | timestamptz | 创建时间 |

## 数据流

1. **认证流**：用户凭据 → Supabase Auth → JWT Token → 前端存储
2. **数据 CRUD**：前端 → Supabase Client SDK → PostgreSQL（RLS 鉴权）
3. **图片上传**：前端 → Supabase Storage → 返回 URL → 存入 travel_records
4. **地理搜索**：前端 → Nominatim API → 返回候选地点列表
5. **地图渲染**：前端本地数据 → react-leaflet → OpenStreetMap 瓦片

## 安全

- RLS (Row Level Security)：用户只能修改自己的旅行记录
- Supabase Auth 管理 JWT，无需自建认证
- API Key 仅使用 anon/public key，不暴露 service_role key
