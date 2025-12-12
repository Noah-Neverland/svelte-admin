# Svelte Admin - 现代化后台管理系统

基于 SvelteKit + TypeScript + TailwindCSS 构建的现代化后台管理系统。

## ✨ 特性

- 🚀 **极速性能** - 基于 SvelteKit，提供极致的开发和运行时性能
- 🎨 **现代化 UI** - 采用 TailwindCSS，美观且易于定制
- 📱 **响应式设计** - 完美适配 PC、平板和移动端
- 🔐 **权限管理** - 内置 RBAC 权限模型
- 🎯 **TypeScript** - 完整的类型支持，减少运行时错误
- 🛠️ **开箱即用** - 预置常用功能模块

## 📦 技术栈

- **框架**: SvelteKit 2.0
- **语言**: TypeScript 5.0
- **样式**: TailwindCSS 3.4
- **图标**: Lucide Icons
- **包管理**: pnpm

## 🚀 快速开始

### 安装依赖

```bash
pnpm install
```

### 启动开发服务器

```bash
pnpm dev
```

访问 `http://localhost:5173` 查看应用。

### 构建生产版本

```bash
pnpm build
```

### 预览生产版本

```bash
pnpm preview
```

## 📁 项目结构

```
svelte-admin/
├── docs/                   # 文档
│   ├── PRD.md              # 产品需求文档
│   └── requirements.md     # 需求文档
├── src/
│   ├── lib/
│   │   ├── components/     # 组件
│   │   │   ├── ui/         # 基础 UI 组件
│   │   │   ├── layout/     # 布局组件
│   │   │   └── business/   # 业务组件
│   │   ├── stores/         # 状态管理
│   │   ├── utils/          # 工具函数
│   │   ├── api/            # API 请求
│   │   ├── types/          # 类型定义
│   │   └── constants/      # 常量配置
│   ├── routes/             # 路由页面
│   │   ├── auth/           # 认证相关页面
│   │   └── admin/          # 管理后台页面
│   ├── app.html            # HTML 模板
│   └── app.css             # 全局样式
├── static/                 # 静态资源
└── tests/                  # 测试文件
```

## 🎯 核心功能

- ✅ 用户认证（登录/登出）
- ✅ 仪表盘数据展示
- ✅ 用户管理（CRUD）
- 🚧 角色权限管理
- 🚧 系统设置
- 🚧 操作日志

## 🎨 主题配色

- **主色**: Indigo (#4F46E5)
- **成功**: Emerald (#10B981)
- **警告**: Amber (#F59E0B)
- **错误**: Red (#EF4444)
- **信息**: Blue (#3B82F6)

## 📝 许可证

MIT License

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

## 📧 联系方式

如有问题，请通过 Issue 反馈。

