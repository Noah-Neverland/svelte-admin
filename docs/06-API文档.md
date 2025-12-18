# API 文档

## 概述

本文档描述了项目中的组件、工具函数和 API 接口。

## 页面组件

### 首页 (`+page.svelte`)

**路径**: `src/routes/+page.svelte`

**描述**: 应用的欢迎页面

**内容**:
```svelte
<h1>Welcome to SvelteKit</h1>
<p>Visit <a href="https://svelte.dev/docs/kit">svelte.dev/docs/kit</a> to read the documentation</p>
```

**路由**: `/`

## 布局组件

### 根布局 (`+layout.svelte`)

**路径**: `src/routes/+layout.svelte`

**描述**: 应用的根布局组件，包裹所有页面

**Props**:
| 属性 | 类型 | 描述 |
|------|------|------|
| children | Snippet | 子组件内容 |

**功能**:
- 设置网站图标 (favicon)
- 导入全局样式
- 渲染子路由内容

**使用的资源**:
- `$lib/assets/favicon.svg`: 网站图标
- `./layout.css`: 全局样式（Tailwind CSS）

**代码示例**:
```svelte
<script lang="ts">
  import './layout.css';
  import favicon from '$lib/assets/favicon.svg';

  let { children } = $props();
</script>

<svelte:head>
  <link rel="icon" href={favicon} />
</svelte:head>

{@render children()}
```

## SvelteKit 路由 API

### 页面组件规范

#### `+page.svelte`
定义页面的 UI 组件。

**Props 类型**:
```typescript
import type { PageData } from './$types';

interface Props {
  data: PageData;
}
```

#### `+page.ts` / `+page.js`
页面的加载函数，在页面渲染前运行。

**类型定义**:
```typescript
import type { PageLoad } from './$types';

export const load: PageLoad = async ({ params, url, fetch }) => {
  // 加载数据
  return {
    // 返回的数据会作为 PageData 传递给组件
  };
};
```

**参数**:
- `params`: 路由参数
- `url`: URL 对象
- `fetch`: 增强的 fetch 函数
- `parent`: 父级加载函数的数据

#### `+page.server.ts` / `+page.server.js`
服务端专用的页面逻辑。

**类型定义**:
```typescript
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params, locals, cookies }) => {
  // 服务端逻辑
  return {
    // 数据
  };
};
```

**表单操作**:
```typescript
import type { Actions } from './$types';

export const actions: Actions = {
  default: async ({ request }) => {
    const data = await request.formData();
    // 处理表单
    return { success: true };
  }
};
```

### 布局组件规范

#### `+layout.svelte`
定义布局的 UI 组件。

**Props**:
```typescript
import type { LayoutData } from './$types';

interface Props {
  data: LayoutData;
  children: Snippet;
}
```

#### `+layout.ts` / `+layout.js`
布局的加载函数。

```typescript
import type { LayoutLoad } from './$types';

export const load: LayoutLoad = async ({ data }) => {
  return {
    // 数据会合并到 LayoutData
  };
};
```

### API 路由

#### `+server.ts` / `+server.js`
创建 API 端点。

**支持的方法**:
```typescript
import { json, error } from '@sveltejs/kit';
import type { RequestHandler } from './$types';

export const GET: RequestHandler = async ({ url, params }) => {
  return json({ data: 'response' });
};

export const POST: RequestHandler = async ({ request }) => {
  const body = await request.json();
  return json({ success: true });
};

export const PUT: RequestHandler = async ({ request }) => {
  // 更新资源
  return json({ updated: true });
};

export const DELETE: RequestHandler = async ({ params }) => {
  // 删除资源
  return json({ deleted: true });
};

export const PATCH: RequestHandler = async ({ request }) => {
  // 部分更新
  return json({ patched: true });
};
```

**响应辅助函数**:
```typescript
import { json, text, redirect, error } from '@sveltejs/kit';

// JSON 响应
return json({ data: 'value' });

// 文本响应
return text('Plain text');

// 重定向
throw redirect(302, '/new-location');

// 错误
throw error(404, 'Not found');

// 自定义响应
return new Response('Custom', {
  status: 200,
  headers: { 'Content-Type': 'text/plain' }
});
```

## SvelteKit Hooks

### 服务端 Hooks (`src/hooks.server.ts`)

```typescript
import type { Handle, HandleFetch, HandleServerError } from '@sveltejs/kit';

// 请求处理
export const handle: Handle = async ({ event, resolve }) => {
  // 在请求处理前
  const response = await resolve(event);
  // 在响应返回前
  return response;
};

// 服务端 fetch
export const handleFetch: HandleFetch = async ({ request, fetch }) => {
  return fetch(request);
};

// 错误处理
export const handleError: HandleServerError = async ({ error, event }) => {
  console.error(error);
  return {
    message: 'Internal error'
  };
};
```

### 客户端 Hooks (`src/hooks.client.ts`)

```typescript
import type { HandleClientError } from '@sveltejs/kit';

// 客户端错误处理
export const handleError: HandleClientError = async ({ error, event }) => {
  console.error(error);
  return {
    message: 'Client error'
  };
};
```

## Svelte 5 Runes API

### $state
创建响应式状态。

```typescript
let count = $state(0);
let user = $state({ name: 'Alice', age: 30 });
```

### $derived
创建派生值。

```typescript
let count = $state(0);
let doubled = $derived(count * 2);
let squared = $derived.by(() => count * count);
```

### $effect
执行副作用。

```typescript
$effect(() => {
  console.log('Count changed:', count);
});

$effect.pre(() => {
  // 在 DOM 更新前执行
});

$effect.root(() => {
  // 手动控制生命周期
  return () => {
    // 清理函数
  };
});
```

### $props
定义组件属性。

```typescript
interface Props {
  name: string;
  age?: number;
}

let { name, age = 18 }: Props = $props();
```

### $bindable
允许属性双向绑定。

```typescript
interface Props {
  value: string;
}

let { value = $bindable() }: Props = $props();
```

### $inspect
调试响应式状态。

```typescript
$inspect(count);
$inspect({ count, doubled });
```

## SvelteKit 模块

### $app/environment

```typescript
import { browser, building, dev, version } from '$app/environment';

if (browser) {
  // 仅在浏览器执行
}

if (dev) {
  // 开发模式
}
```

### $app/navigation

```typescript
import { 
  goto, 
  invalidate, 
  invalidateAll,
  preloadData,
  preloadCode,
  beforeNavigate,
  afterNavigate,
  onNavigate,
  disableScrollHandling
} from '$app/navigation';

// 编程式导航
await goto('/path');
await goto('/path', { replaceState: true });

// 重新加载数据
await invalidate('/api/data');
await invalidateAll();

// 预加载
await preloadData('/path');
await preloadCode('/path');

// 导航守卫
beforeNavigate(({ from, to, cancel }) => {
  if (unsavedChanges) {
    cancel();
  }
});

afterNavigate(({ from, to, type }) => {
  console.log('Navigated to', to);
});
```

### $app/stores

```typescript
import { page, navigating, updated } from '$app/stores';

// 当前页面信息
$page.url;
$page.params;
$page.route.id;
$page.data;
$page.form;
$page.error;

// 导航状态
if ($navigating) {
  console.log('Navigating to:', $navigating.to);
}

// 应用更新检测
if ($updated) {
  location.reload();
}
```

### $app/paths

```typescript
import { base, assets } from '$app/paths';

const imagePath = `${assets}/images/logo.png`;
const apiPath = `${base}/api/users`;
```

### $env/static/public

```typescript
// 客户端和服务端都可访问
import { PUBLIC_API_URL } from '$env/static/public';
```

### $env/static/private

```typescript
// 仅服务端可访问
import { DATABASE_URL, SECRET_KEY } from '$env/static/private';
```

### $env/dynamic/public

```typescript
// 运行时环境变量
import { env } from '$env/dynamic/public';
console.log(env.PUBLIC_API_URL);
```

### $env/dynamic/private

```typescript
// 运行时私有环境变量
import { env } from '$env/dynamic/private';
console.log(env.SECRET_KEY);
```

## 工具函数

### @sveltejs/kit

```typescript
import { 
  error,
  fail,
  json,
  redirect,
  text,
  isHttpError,
  isRedirect
} from '@sveltejs/kit';

// 抛出错误
throw error(404, 'Not found');
throw error(500, { message: 'Server error' });

// 表单失败响应
return fail(400, { email: 'Invalid email' });

// JSON 响应
return json({ data: [] });

// 重定向
throw redirect(302, '/login');

// 文本响应
return text('Plain text');

// 错误检测
if (isHttpError(err)) {
  console.log(err.status);
}

if (isRedirect(response)) {
  console.log(response.location);
}
```

## 类型工具

### 自动生成的类型

SvelteKit 会自动生成类型文件：

```typescript
// 在任何路由文件中
import type { 
  PageData,
  PageServerData,
  Actions,
  PageLoad,
  PageServerLoad,
  LayoutData,
  LayoutServerData,
  LayoutLoad,
  LayoutServerLoad,
  RequestHandler
} from './$types';
```

### App 命名空间

在 `src/app.d.ts` 中扩展类型：

```typescript
declare global {
  namespace App {
    interface Locals {
      user?: {
        id: string;
        name: string;
      };
    }
    
    interface PageData {
      timestamp: number;
    }
    
    interface Error {
      code?: string;
    }
    
    interface Platform {
      // 平台特定类型
    }
  }
}

export {};
```

## 常用模式

### 受保护的路由

```typescript
// src/routes/admin/+page.server.ts
import { redirect } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals }) => {
  if (!locals.user) {
    throw redirect(302, '/login');
  }
  
  return {
    user: locals.user
  };
};
```

### 表单处理

```svelte
<!-- src/routes/login/+page.svelte -->
<script lang="ts">
  import type { ActionData } from './$types';
  
  let { form }: { form: ActionData } = $props();
</script>

<form method="POST">
  <input name="email" type="email" required />
  <input name="password" type="password" required />
  
  {#if form?.error}
    <p class="error">{form.error}</p>
  {/if}
  
  <button type="submit">Login</button>
</form>
```

```typescript
// src/routes/login/+page.server.ts
import { fail, redirect } from '@sveltejs/kit';
import type { Actions } from './$types';

export const actions: Actions = {
  default: async ({ request, cookies }) => {
    const data = await request.formData();
    const email = data.get('email');
    const password = data.get('password');
    
    const user = await authenticate(email, password);
    
    if (!user) {
      return fail(400, { error: 'Invalid credentials' });
    }
    
    cookies.set('session', user.sessionId, { path: '/' });
    throw redirect(302, '/dashboard');
  }
};
```

### 数据加载和缓存

```typescript
// src/routes/posts/+page.ts
import type { PageLoad } from './$types';

export const load: PageLoad = async ({ fetch, depends }) => {
  depends('posts:list');
  
  const response = await fetch('/api/posts');
  const posts = await response.json();
  
  return { posts };
};
```

### 通用组件模式

```svelte
<!-- src/lib/components/Card.svelte -->
<script lang="ts">
  interface Props {
    title: string;
    description?: string;
    children?: Snippet;
    footer?: Snippet;
  }
  
  let { title, description, children, footer }: Props = $props();
</script>

<div class="card">
  <div class="card-header">
    <h2>{title}</h2>
    {#if description}
      <p>{description}</p>
    {/if}
  </div>
  
  <div class="card-body">
    {@render children?.()}
  </div>
  
  {#if footer}
    <div class="card-footer">
      {@render footer()}
    </div>
  {/if}
</div>

<style>
  .card {
    border: 1px solid #e5e7eb;
    border-radius: 0.5rem;
    padding: 1rem;
  }
</style>
```

## 参考资源

- [SvelteKit 官方文档](https://kit.svelte.dev/docs)
- [Svelte 5 文档](https://svelte.dev/docs/svelte/overview)
- [TypeScript 文档](https://www.typescriptlang.org/docs/)
- [Tailwind CSS 文档](https://tailwindcss.com/docs)

