# 后台管理系统 - 需求与设计文档

## 1. 核心功能需求

本系统旨在提供一个通用、高效的后台管理解决方案。

### 1.1 系统模块
| 模块名称 | 功能点 | 描述 |
| :--- | :--- | :--- |
| **认证模块** | 登录/登出 | 支持账号密码登录，JWT Token 鉴权，自动刷新 Token。 |
| **仪表盘 (Dashboard)** | 数据概览 | 展示核心业务指标（如新增用户数、活跃度、销售额等）的统计图表。 |
| **用户管理** | 用户列表 | 分页展示，支持多条件搜索（用户名、手机号、状态）。 |
| | 新增/编辑 | 录入用户信息，分配角色。 |
| | 状态控制 | 启用/禁用用户账号。 |
| **权限管理 (RBAC)** | 角色管理 | 创建角色（如管理员、运营、客服），配置角色权限。 |
| | 菜单/资源管理 | 定义系统菜单结构，设置 API 访问权限。 |
| **系统设置** | 基础配置 | 站点名称、Logo、默认语言等配置。 |
| | 操作日志 | 记录用户的关键操作行为（Who, When, What, Result）。 |

### 1.2 非功能性需求
- **响应式设计**：完美适配 PC 端与移动端。
- **安全性**：敏感数据加密传输，防 XSS/CSRF 攻击。
- **性能**：首屏加载时间 < 1.5s，API 响应 < 300ms。

---

## 2. 页面布局设计

采用经典的 **"侧边栏 + 顶部导航 + 内容区"** 布局结构。

### 2.1 布局结构图 (Mermaid)

```mermaid
graph TD
    subgraph Browser["浏览器窗口"]
        direction TB
        Sidebar["侧边栏 (Sidebar)<br/>- Logo<br/>- 多级菜单"]
        
        subgraph RightArea["右侧区域"]
            direction TB
            Header["顶部导航栏 (Header)<br/>- 面包屑<br/>- 用户头像/下拉菜单<br/>- 主题切换<br/>- 全屏/通知"]
            
            subgraph ContentWrapper["内容区域 (Content Wrapper)"]
                Tabs["标签页导航 (Tags View) - 可选"]
                PageContent["页面主体 (Page Content)<br/>- 路由视图 (Router View)"]
            end
            
            Footer["底部版权栏 (Footer)"]
        end
    end

    Sidebar -->|固定宽/收缩| Browser
    Header -->|固定高| RightArea
    ContentWrapper -->|自适应高度| RightArea
    
    style Sidebar fill:#001529,color:#fff
    style Header fill:#fff,stroke:#ddd
    style PageContent fill:#f0f2f5,stroke:none
```

### 2.2 布局交互细节
1.  **侧边栏 (Sidebar)**：支持折叠/展开，移动端自动转为抽屉式菜单。
2.  **顶部 (Header)**：包含面包屑导航，右侧放置个人中心、消息通知、主题切换开关。
3.  **内容区 (Content)**：
    *   **Padding**：保持统一的内边距（如 24px）。
    *   **卡片式设计**：主要内容包裹在白色圆角卡片中，与灰色背景形成对比。

---

## 3. UI 风格与配色建议

### 3.1 总体风格
**"现代、极简、专业" (Modern, Minimalist, Professional)**
*   **扁平化**：去除多余的阴影和渐变，强调内容本身。
*   **微交互**：按钮点击、菜单切换时增加细腻的过渡动画。
*   **圆角**：统一使用适度的圆角（Radius: 6px 或 8px），显得亲和且现代。

### 3.2 推荐配色方案 (Color Palette)

基于 **Svelte** 生态，建议参考 Tailwind CSS 或类似系统色板。

#### 主色调 (Primary)
用于品牌识别、主按钮、选中状态。
*   **Indigo (靛蓝)**: `#4F46E5` (Tailwind Indigo-600) - *推荐，沉稳且科技感强*
*   **Blue (科技蓝)**: `#2563EB` (Tailwind Blue-600) - *经典企业风*

#### 功能色 (Functional)
*   **Success (成功)**: `#10B981` (Emerald-500)
*   **Warning (警告)**: `#F59E0B` (Amber-500)
*   **Error (错误)**: `#EF4444` (Red-500)
*   **Info (信息)**: `#3B82F6` (Blue-500)

#### 中性色 (Neutral)
用于背景、边框、文字。
*   **Body Background (页面背景)**: `#F3F4F6` (Gray-100) - *浅灰背景护眼且区分层级*
*   **Component Background (组件背景)**: `#FFFFFF` (White)
*   **Primary Text (主要文字)**: `#111827` (Gray-900)
*   **Secondary Text (次要文字)**: `#6B7280` (Gray-500)
*   **Border (边框)**: `#E5E7EB` (Gray-200)

### 3.3 字体建议
*   优先使用系统默认字体栈 (System UI Font Stack) 以获得最佳性能和原生体验。
*   **英数**: Inter, Roboto, San Francisco, Segoe UI.
*   **中文**: PingFang SC (Mac), Microsoft YaHei (Windows), Noto Sans SC.

