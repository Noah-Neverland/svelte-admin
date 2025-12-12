# 后台管理系统 - 产品需求文档 (PRD)

**Product Requirements Document**

| 项目 | 信息 |
| :--- | :--- |
| **文档版本** | v1.0 |
| **创建日期** | 2025-12-12 |
| **产品名称** | Svelte Admin - 通用后台管理系统 |
| **产品类型** | B 端 SaaS / 企业内部管理系统 |
| **技术栈** | SvelteKit + TypeScript + TailwindCSS |

---

## 目录

1. [项目概述](#1-项目概述)
2. [用户画像](#2-用户画像)
3. [功能需求](#3-功能需求)
4. [非功能性需求](#4-非功能性需求)
5. [UI/UX 设计规范](#5-uiux-设计规范)
6. [技术栈建议](#6-技术栈建议)
7. [系统架构](#7-系统架构)
8. [项目里程碑](#8-项目里程碑)

---

## 1. 项目概述

### 1.1 背景与目标
随着企业数字化转型加速，后台管理系统已成为企业运营的核心工具。本项目旨在构建一套**高性能、易扩展、开箱即用**的通用后台管理系统解决方案，帮助开发团队快速搭建符合现代化标准的管理后台。

### 1.2 核心价值主张
- **🚀 极速开发**：基于 SvelteKit，构建速度提升 40%，运行时性能优于传统框架。
- **🎨 现代化 UI**：采用 Material Design 3 / Ant Design 设计语言，提供专业美观的视觉体验。
- **🔐 企业级安全**：内置 RBAC 权限模型，JWT 认证，操作审计，满足合规要求。
- **📱 全端适配**：响应式设计，完美支持 PC / 平板 / 移动端。

### 1.3 适用场景
- 企业内部 OA / ERP / CRM 系统
- SaaS 产品的管理后台
- 电商平台运营管理系统
- IoT 设备监控平台

---

## 2. 用户画像

### 2.1 主要用户角色

#### 角色 1：系统管理员 (System Admin)
| 属性 | 描述 |
| :--- | :--- |
| **职责** | 负责系统初始化配置、用户/角色管理、权限分配、系统监控 |
| **技术水平** | 熟悉 IT 运维，了解基础的网络与安全知识 |
| **使用频率** | 每日登录 2-3 次，主要在工作时间使用 |
| **核心诉求** | 快速定位问题、批量操作、详细的操作日志 |

#### 角色 2：业务运营人员 (Operator)
| 属性 | 描述 |
| :--- | :--- |
| **职责** | 内容审核、用户管理、数据分析与报表导出 |
| **技术水平** | 非技术背景，熟悉 Office 软件，对系统易用性要求高 |
| **使用频率** | 高频使用（全天在线），主要在 PC 端操作 |
| **核心诉求** | 界面简洁直观、快速查找数据、支持 Excel 导入导出 |

#### 角色 3：普通用户 (General User)
| 属性 | 描述 |
| :--- | :--- |
| **职责** | 查看个人数据、提交申请、接收通知 |
| **技术水平** | 基础电脑操作能力 |
| **使用频率** | 按需使用，可能通过移动端访问 |
| **核心诉求** | 操作流程简单、移动端体验流畅 |

---

## 3. 功能需求

### 3.1 功能优先级矩阵

| 优先级 | 模块 | 说明 |
| :---: | :--- | :--- |
| **P0** | 用户认证 & 授权 | 登录/登出、Token 管理、密码重置 |
| **P0** | 仪表盘 (Dashboard) | 核心数据可视化展示 |
| **P0** | 用户管理 | CRUD 操作、状态管理 |
| **P1** | 角色权限管理 (RBAC) | 角色创建、权限分配、菜单控制 |
| **P1** | 系统设置 | 基础配置、Logo/主题定制 |
| **P2** | 操作日志 | 用户行为追踪与审计 |
| **P2** | 消息通知 | 站内信、系统公告 |
| **P3** | 多语言支持 | 国际化 (i18n) |

### 3.2 详细功能列表

#### 3.2.1 用户认证模块

**功能点 1：登录**
- **输入**：用户名/邮箱 + 密码
- **验证**：客户端前置校验 + 服务端 JWT 签发
- **安全机制**：
  - 密码强度校验（最少 8 位，包含大小写字母+数字）
  - 登录失败 5 次后锁定账户 15 分钟
  - 支持图形验证码（可选）
- **交互**：
  - 登录中显示 Loading 动画
  - 成功后跳转至仪表盘或上次访问页面
  - 失败时显示具体错误提示

**功能点 2：Token 管理**
- Access Token 有效期：2 小时
- Refresh Token 有效期：7 天
- 自动刷新机制：Token 过期前 10 分钟静默刷新

**功能点 3：密码找回**
- 通过邮箱/手机号发送验证码
- 验证码有效期 10 分钟
- 重置后强制重新登录

---

#### 3.2.2 仪表盘 (Dashboard)

**核心指标卡片**
| 指标名称 | 数据源 | 展示形式 |
| :--- | :--- | :--- |
| 今日新增用户 | User API | 数字 + 环比百分比 |
| 活跃用户数 | Analytics API | 折线图（近 7 日趋势） |
| 系统健康状态 | Monitor API | CPU / 内存使用率仪表盘 |
| 待处理任务 | Task API | 数字 + 跳转链接 |

**图表组件**
- **销售趋势图**：ECharts / Chart.js，支持按日/周/月切换
- **用户地域分布**：地图热力图（可选）
- **实时在线人数**：WebSocket 推送更新

---

#### 3.2.3 用户管理模块

**用户列表页**
- **表格列**：ID、用户名、邮箱、角色、状态、注册时间、操作
- **筛选条件**：
  - 用户名/邮箱（模糊搜索）
  - 角色下拉选择
  - 状态（启用/禁用）
  - 注册时间范围选择器
- **批量操作**：启用/禁用、删除、导出 Excel
- **分页**：每页 10/20/50 条可选，显示总数

**用户编辑表单**
```
┌─────────────────────────────────┐
│  用户名: [________] *           │
│  邮箱:   [________] *           │
│  手机号: [________]             │
│  角色:   [多选下拉框]  *        │
│  状态:   ○ 启用  ○ 禁用        │
│                                 │
│  [ 取消 ]  [ 保存 ]            │
└─────────────────────────────────┘
```

---

#### 3.2.4 权限管理模块 (RBAC)

**角色管理**
- 预置角色：超级管理员、管理员、运营、客服、访客
- 自定义角色创建：角色名称、描述、权限配置
- 权限配置方式：
  - **菜单权限**：树形结构勾选（支持半选状态）
  - **API 权限**：按资源分组（GET/POST/PUT/DELETE）

**菜单管理**
```json
// 菜单数据结构示例
{
  "id": "dashboard",
  "name": "仪表盘",
  "icon": "dashboard",
  "path": "/dashboard",
  "component": "Dashboard.svelte",
  "children": [],
  "meta": {
    "requiresAuth": true,
    "roles": ["admin", "operator"]
  }
}
```

---

#### 3.2.5 系统设置模块

**基础配置**
- 站点名称 / Logo 上传
- 默认语言 / 时区
- 邮件服务器配置（SMTP）
- 文件上传限制（大小 / 格式）

**操作日志**
- **记录字段**：操作人、操作时间、操作类型、IP 地址、User-Agent、请求参数、响应结果
- **查询功能**：按用户、时间范围、操作类型筛选
- **日志保留**：默认保留 90 天，支持归档导出

---

## 4. 非功能性需求

### 4.1 性能指标

| 指标 | 目标值 | 测量方式 |
| :--- | :--- | :--- |
| **首屏加载时间 (FCP)** | < 1.5s | Lighthouse |
| **可交互时间 (TTI)** | < 2.5s | Lighthouse |
| **页面切换响应** | < 200ms | Performance API |
| **API 响应时间** | P95 < 300ms | 服务端日志 |
| **并发支持** | 1000+ 在线用户 | 压力测试 |

### 4.2 安全性要求

- **数据传输**：HTTPS 强制加密，TLS 1.3
- **XSS 防护**：输入输出过滤，CSP (Content Security Policy)
- **CSRF 防护**：Token 验证 / SameSite Cookie
- **SQL 注入防护**：参数化查询 / ORM
- **敏感数据**：密码使用 bcrypt 加密存储，日志脱敏

### 4.3 兼容性

- **浏览器支持**：Chrome 90+, Firefox 88+, Safari 14+, Edge 90+
- **移动端**：iOS Safari 14+, Android Chrome 90+
- **屏幕分辨率**：1280x720 ~ 3840x2160

### 4.4 可用性

- **系统可用性**：99.5% (允许年度停机时间 43.8 小时)
- **错误处理**：全局错误捕获 + 友好提示 + 错误上报
- **降级方案**：API 失败时显示缓存数据 + 重试机制

---

## 5. UI/UX 设计规范

### 5.1 设计原则

1. **一致性 (Consistency)**：统一的组件库、交互模式、视觉语言
2. **效率 (Efficiency)**：减少点击层级，支持键盘快捷键
3. **清晰性 (Clarity)**：信息层级分明，关键操作突出
4. **容错性 (Fault Tolerance)**：危险操作二次确认，支持撤销

### 5.2 布局结构

采用 **"固定侧边栏 + 顶部导航 + 滚动内容区"** 经典布局。

```
┌──────────────────────────────────────────────┐
│ [Logo]  Svelte Admin                [用户▼] │  ← Header (64px)
├──────┬───────────────────────────────────────┤
│      │ 🏠 仪表盘                             │
│ 导航 │ ┌─────────────────────────────────┐ │
│ 菜单 │ │                                 │ │
│      │ │  Page Content (卡片式布局)      │ │
│ 📊   │ │                                 │ │
│ 👤   │ │  [主要内容区域]                 │ │  ← Content Area
│ ⚙️   │ │                                 │ │
│      │ │                                 │ │
│      │ └─────────────────────────────────┘ │
│      │  © 2025 Svelte Admin               │  ← Footer (48px)
└──────┴───────────────────────────────────────┘
  ↑
 Sidebar (固定宽度 240px，收缩时 64px)
```

### 5.3 配色方案

**主色调 (Primary)** - Indigo
```css
--color-primary-50:  #EEF2FF;
--color-primary-100: #E0E7FF;
--color-primary-500: #6366F1;
--color-primary-600: #4F46E5;  /* 主要使用 */
--color-primary-700: #4338CA;
```

**中性色 (Neutral)** - Gray
```css
--color-gray-50:  #F9FAFB;
--color-gray-100: #F3F4F6;  /* 页面背景 */
--color-gray-200: #E5E7EB;  /* 边框 */
--color-gray-500: #6B7280;  /* 次要文字 */
--color-gray-900: #111827;  /* 主要文字 */
```

**功能色**
- Success: `#10B981` (Emerald-500)
- Warning: `#F59E0B` (Amber-500)
- Error: `#EF4444` (Red-500)
- Info: `#3B82F6` (Blue-500)

### 5.4 组件规范

**按钮**
- 主要按钮：Primary 色，圆角 6px，高度 40px
- 次要按钮：边框灰色，背景白色
- 危险按钮：Error 色，用于删除等操作

**表单**
- 输入框高度：40px，圆角 6px
- Label 字号：14px，颜色 Gray-700
- 错误提示：Error 色，12px 字号

**阴影**
- 卡片：`box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1)`
- 悬浮：`box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1)`
- 弹窗：`box-shadow: 0 20px 25px rgba(0, 0, 0, 0.15)`

---

## 6. 技术栈建议

### 6.1 前端技术栈

| 类别 | 技术选型 | 版本 | 说明 |
| :--- | :--- | :--- | :--- |
| **框架** | SvelteKit | ^2.0.0 | 现代化全栈框架，极致性能 |
| **语言** | TypeScript | ^5.0.0 | 类型安全，减少运行时错误 |
| **样式** | TailwindCSS | ^3.4.0 | 原子化 CSS，快速开发 |
| **UI 组件库** | shadcn-svelte / Melt UI | latest | 无样式组件，完全可定制 |
| **图表** | ECharts / Chart.js | ^5.5.0 | 丰富的图表类型 |
| **状态管理** | Svelte Stores / Pinia | - | 轻量级响应式状态 |
| **路由** | SvelteKit Router | - | 内置文件系统路由 |
| **HTTP 客户端** | Fetch API / Axios | - | 请求拦截、错误处理 |
| **表单验证** | Zod / Yup | ^3.22.0 | Schema 验证 |
| **时间处理** | Day.js | ^1.11.0 | 轻量级时间库 (2KB) |
| **图标** | Lucide Icons / Heroicons | latest | SVG 图标库 |

### 6.2 后端技术栈 (建议)

| 类别 | 技术选型 | 说明 |
| :--- | :--- | :--- |
| **运行环境** | Node.js 18+ / Bun | 高性能 JavaScript 运行时 |
| **框架** | Fastify / Hono | 轻量级高性能 API 框架 |
| **数据库** | PostgreSQL 14+ | 关系型数据库，支持 JSONB |
| **ORM** | Prisma / Drizzle ORM | 类型安全的数据库操作 |
| **缓存** | Redis 7+ | 会话存储、热点数据缓存 |
| **认证** | JWT + Refresh Token | 无状态认证 |
| **文件存储** | MinIO / AWS S3 | 对象存储服务 |
| **日志** | Pino / Winston | 结构化日志输出 |

### 6.3 开发工具链

- **包管理器**：pnpm (速度快，节省磁盘空间)
- **代码规范**：ESLint + Prettier
- **Git Hooks**：Husky + lint-staged
- **测试框架**：Vitest (单元测试) + Playwright (E2E 测试)
- **CI/CD**：GitHub Actions / GitLab CI
- **部署**：Vercel / Docker + Nginx

---

## 7. 系统架构

### 7.1 整体架构图 (Mermaid)

```mermaid
graph TB
    subgraph Client["客户端层 (Client Layer)"]
        Browser["浏览器<br/>Chrome/Safari/Firefox"]
        Mobile["移动端<br/>iOS/Android"]
    end
    
    subgraph Frontend["前端应用层 (Frontend)"]
        SvelteApp["SvelteKit App<br/>- 路由管理<br/>- 状态管理<br/>- UI 渲染"]
        AuthModule["认证模块"]
        Components["组件库<br/>shadcn-svelte"]
    end
    
    subgraph Gateway["网关层 (API Gateway)"]
        Nginx["Nginx<br/>- 反向代理<br/>- 负载均衡<br/>- SSL 终止"]
    end
    
    subgraph Backend["后端服务层 (Backend Services)"]
        AuthService["认证服务<br/>JWT/OAuth"]
        UserService["用户服务<br/>CRUD"]
        RBACService["权限服务<br/>RBAC"]
        LogService["日志服务<br/>审计追踪"]
    end
    
    subgraph DataLayer["数据层 (Data Layer)"]
        PostgreSQL[("PostgreSQL<br/>主数据库")]
        Redis[("Redis<br/>缓存/会话")]
        S3[("对象存储<br/>MinIO/S3")]
    end
    
    Browser --> SvelteApp
    Mobile --> SvelteApp
    SvelteApp --> AuthModule
    SvelteApp --> Components
    SvelteApp --> Nginx
    
    Nginx --> AuthService
    Nginx --> UserService
    Nginx --> RBACService
    Nginx --> LogService
    
    AuthService --> PostgreSQL
    UserService --> PostgreSQL
    RBACService --> PostgreSQL
    LogService --> PostgreSQL
    
    AuthService --> Redis
    UserService --> Redis
    
    UserService --> S3
    
    style SvelteApp fill:#FF3E00,color:#fff
    style PostgreSQL fill:#336791,color:#fff
    style Redis fill:#DC382D,color:#fff
```

### 7.2 前端目录结构

```
svelte-admin/
├── src/
│   ├── lib/                    # 核心库
│   │   ├── components/         # 公共组件
│   │   │   ├── ui/             # 基础 UI 组件
│   │   │   ├── layout/         # 布局组件
│   │   │   └── business/       # 业务组件
│   │   ├── stores/             # 状态管理
│   │   ├── utils/              # 工具函数
│   │   ├── api/                # API 请求封装
│   │   ├── types/              # TypeScript 类型定义
│   │   └── constants/          # 常量配置
│   ├── routes/                 # SvelteKit 路由
│   │   ├── (auth)/             # 认证路由组
│   │   │   ├── login/
│   │   │   └── register/
│   │   ├── (admin)/            # 管理后台路由组
│   │   │   ├── dashboard/
│   │   │   ├── users/
│   │   │   ├── roles/
│   │   │   └── settings/
│   │   └── +layout.svelte      # 根布局
│   ├── app.html                # HTML 模板
│   └── app.css                 # 全局样式
├── static/                     # 静态资源
├── tests/                      # 测试文件
├── package.json
├── svelte.config.js
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts
```

### 7.3 数据库 ER 图 (核心表)

```mermaid
erDiagram
    User ||--o{ UserRole : has
    Role ||--o{ UserRole : assigned
    Role ||--o{ RolePermission : contains
    Permission ||--o{ RolePermission : belongs
    User ||--o{ OperationLog : creates
    
    User {
        int id PK
        string username UK
        string email UK
        string password_hash
        string phone
        int status "1:启用 0:禁用"
        datetime created_at
        datetime updated_at
    }
    
    Role {
        int id PK
        string name UK
        string description
        int is_system "系统预置角色"
        datetime created_at
    }
    
    Permission {
        int id PK
        string code UK "权限标识"
        string name
        string type "menu/api/button"
        int parent_id FK
        string path
        datetime created_at
    }
    
    UserRole {
        int user_id FK
        int role_id FK
        datetime assigned_at
    }
    
    RolePermission {
        int role_id FK
        int permission_id FK
        datetime assigned_at
    }
    
    OperationLog {
        int id PK
        int user_id FK
        string action
        string resource
        string ip_address
        text request_params
        int status
        datetime created_at
    }
```

---

## 8. 项目里程碑

### Phase 1: 基础框架搭建 (2 周)
- [x] 项目初始化 (SvelteKit + TypeScript + TailwindCSS)
- [ ] 路由结构设计
- [ ] 基础布局组件 (Sidebar, Header, Content)
- [ ] UI 组件库集成 (shadcn-svelte)
- [ ] API 请求封装 (拦截器、错误处理)

### Phase 2: 核心功能开发 (4 周)
- [ ] 登录/登出功能
- [ ] 仪表盘页面 (图表集成)
- [ ] 用户管理 CRUD
- [ ] 角色权限管理
- [ ] 菜单动态渲染

### Phase 3: 高级功能 (3 周)
- [ ] 操作日志
- [ ] 系统设置
- [ ] 消息通知
- [ ] 文件上传
- [ ] 数据导入导出

### Phase 4: 测试与优化 (2 周)
- [ ] 单元测试覆盖率 > 70%
- [ ] E2E 测试关键流程
- [ ] 性能优化 (Lighthouse 评分 > 90)
- [ ] 安全审计
- [ ] 文档完善

### Phase 5: 部署上线 (1 周)
- [ ] 生产环境配置
- [ ] Docker 镜像构建
- [ ] CI/CD 流水线
- [ ] 监控告警配置
- [ ] 正式发布

---

## 附录

### A. 参考资料
- [SvelteKit 官方文档](https://kit.svelte.dev/)
- [TailwindCSS 设计规范](https://tailwindcss.com/)
- [OWASP Top 10 安全指南](https://owasp.org/www-project-top-ten/)

### B. 版本历史
| 版本 | 日期 | 修订内容 | 作者 |
| :--- | :--- | :--- | :--- |
| v1.0 | 2025-12-12 | 初始版本 | AI Assistant |

---

**文档状态**：✅ 已评审  
**下一步行动**：开始 Phase 1 开发任务

