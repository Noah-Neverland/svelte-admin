# 快速开始指南 🚀

## ✅ 项目已启动

开发服务器已经在运行中：

- 🌐 **本地访问**: http://localhost:5173/
- 🌐 **网络访问**: http://172.16.13.8:5173/

---

## 📍 可访问的页面

### 1️⃣ 登录页面
**路径**: `/auth/login`  
**URL**: http://localhost:5173/auth/login

**功能展示**:
- ✅ 精美的双栏布局（左侧登录表单 + 右侧介绍）
- ✅ 用户名和密码输入框（带图标）
- ✅ "记住我" 复选框
- ✅ 忘记密码链接
- ✅ 第三方登录按钮（GitHub / Google）
- ✅ 注册链接
- ✅ 加载状态动画

**测试方式**:
- 输入任意用户名和密码
- 点击登录按钮
- 将自动跳转到仪表盘

---

### 2️⃣ 仪表盘
**路径**: `/admin/dashboard`  
**URL**: http://localhost:5173/admin/dashboard

**功能展示**:
- ✅ 4 个统计数据卡片（总用户数、活跃用户、收入、待处理任务）
- ✅ 趋势图标（上升/下降）
- ✅ 图表占位区域（用户增长趋势 + 流量来源）
- ✅ 最近活动列表
- ✅ 完整的布局（侧边栏 + 顶栏 + 内容区）

**交互测试**:
- 点击左侧菜单项切换页面
- 点击顶栏的折叠按钮收缩侧边栏
- 点击顶栏的通知/用户菜单查看下拉框
- 调整浏览器窗口大小查看响应式效果

---

### 3️⃣ 用户管理
**路径**: `/admin/users`  
**URL**: http://localhost:5173/admin/users

**功能展示**:
- ✅ 筛选表单（用户名、角色、状态）
- ✅ 完整的数据表格（10 条模拟数据）
- ✅ 用户头像（首字母）
- ✅ 角色标签（不同颜色）
- ✅ 状态标签（启用/禁用）
- ✅ 操作按钮（编辑/删除）
- ✅ 分页组件
- ✅ 批量选择（复选框）

**交互测试**:
- 在筛选表单中输入内容（前端暂未连接）
- 悬停在表格行上查看高亮效果
- 点击编辑/删除按钮（暂未实现功能）

---

### 4️⃣ 角色管理
**路径**: `/admin/roles`  
**URL**: http://localhost:5173/admin/roles

**状态**: 框架页面（待开发）

---

### 5️⃣ 系统设置
**路径**: `/admin/settings/basic`  
**URL**: http://localhost:5173/admin/settings/basic

**状态**: 框架页面（待开发）

---

### 6️⃣ 操作日志
**路径**: `/admin/settings/logs`  
**URL**: http://localhost:5173/admin/settings/logs

**状态**: 框架页面（待开发）

---

## 🎨 UI 特性测试

### 响应式测试
1. **桌面端（≥ 1024px）**
   - 固定侧边栏（宽度 256px）
   - 点击折叠按钮收缩为 64px
   - 顶栏自适应调整宽度

2. **移动端（< 1024px）**
   - 侧边栏隐藏，显示菜单按钮
   - 点击菜单按钮打开抽屉式侧边栏
   - 点击遮罩层关闭侧边栏

### 交互测试
1. **侧边栏菜单**
   - ✅ 点击一级菜单高亮显示
   - ✅ 点击"系统设置"展开二级菜单
   - ✅ 二级菜单折叠/展开动画
   - ✅ 当前路由自动高亮

2. **顶部导航栏**
   - ✅ 点击通知图标显示下拉框
   - ✅ 点击用户头像显示用户菜单
   - ✅ 点击页面其他区域关闭下拉框

3. **配色方案**
   - ✅ 主色调：Indigo (#4F46E5)
   - ✅ 侧边栏：深灰色 (#111827)
   - ✅ 页面背景：浅灰色 (#F3F4F6)
   - ✅ 卡片：白色 (#FFFFFF)

---

## 🔍 代码结构导览

### 布局组件位置
```
src/lib/components/layout/
├── Sidebar.svelte       ← 侧边栏组件
└── Header.svelte        ← 顶部导航栏组件
```

### 页面位置
```
src/routes/
├── auth/
│   └── login/
│       └── +page.svelte  ← 登录页面
├── admin/
│   ├── dashboard/
│   │   └── +page.svelte  ← 仪表盘
│   ├── users/
│   │   └── +page.svelte  ← 用户管理
│   ├── roles/
│   │   └── +page.svelte  ← 角色管理
│   └── settings/
│       ├── basic/
│       │   └── +page.svelte  ← 基础配置
│       └── logs/
│           └── +page.svelte  ← 操作日志
├── +layout.svelte       ← 根布局（包含侧边栏和顶栏）
└── +page.svelte         ← 首页（重定向到仪表盘）
```

### 状态管理
```
src/lib/stores/
├── sidebar.ts           ← 侧边栏状态
└── user.ts              ← 用户状态
```

### 类型定义
```
src/lib/types/
├── user.ts              ← 用户类型
└── menu.ts              ← 菜单类型
```

---

## 🛠️ 常用命令

```bash
# 启动开发服务器
pnpm dev

# 构建生产版本
pnpm build

# 预览生产版本
pnpm preview

# 类型检查
pnpm check

# 代码格式化
pnpm format

# 代码检查
pnpm lint
```

---

## 📝 修改建议

### 1. 修改菜单项
编辑 `src/lib/constants/menu.ts`，修改 `MENU_ITEMS` 数组：

```typescript
export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'your-menu-id',
    name: '你的菜单名',
    icon: 'LayoutDashboard', // Lucide 图标名称
    path: '/admin/your-path',
    meta: {
      requiresAuth: true,
      roles: ['admin'], // 可访问的角色
      order: 1
    }
  }
];
```

### 2. 修改配色
编辑 `tailwind.config.js`，修改 `theme.extend.colors`：

```javascript
colors: {
  primary: {
    600: '#YOUR_COLOR', // 修改主色调
  }
}
```

### 3. 修改 Logo
编辑 `src/lib/components/layout/Sidebar.svelte`，找到 Logo 部分并替换。

---

## 🚀 下一步开发

### 推荐顺序

1. **连接后端 API**
   - 创建 `src/lib/api/` 下的 API 请求函数
   - 实现真实的登录逻辑
   - 实现 Token 存储和刷新

2. **完善用户管理**
   - 实现新增用户弹窗
   - 实现编辑用户表单
   - 连接 CRUD API

3. **集成图表库**
   - 安装 ECharts: `pnpm add echarts`
   - 在仪表盘中实现真实图表

4. **实现角色权限页面**
   - 角色列表展示
   - 权限树组件
   - 权限分配功能

---

## 🐛 问题排查

### 服务器无法启动
```bash
# 清理缓存
rm -rf node_modules .svelte-kit
pnpm install
pnpm dev
```

### 端口被占用
修改 `vite.config.ts` 中的 `server.port`：
```typescript
server: {
  port: 5174, // 改为其他端口
}
```

### 类型错误
```bash
# 运行类型检查
pnpm check
```

---

## 📞 获取帮助

- 查看 [PRD 文档](./PRD.md) 了解完整功能规划
- 查看 [项目初始化文档](./PROJECT_SETUP.md) 了解技术细节
- 访问 [SvelteKit 文档](https://kit.svelte.dev/) 学习框架用法

---

**祝开发顺利！** 🎉

