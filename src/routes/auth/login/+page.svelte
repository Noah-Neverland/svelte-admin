<script lang="ts">
	import * as Icons from 'lucide-svelte';
	import { goto } from '$app/navigation';
	
	let username = $state('');
	let password = $state('');
	let rememberMe = $state(false);
	let loading = $state(false);
	
	async function handleLogin(e: Event) {
		e.preventDefault();
		loading = true;
		
		// Mock login
		setTimeout(() => {
			loading = false;
			goto('/admin/dashboard');
		}, 1000);
	}
</script>

<svelte:head>
	<title>登录 - Svelte Admin</title>
</svelte:head>

<div class="flex min-h-screen">
	<!-- Left: Login Form -->
	<div class="flex w-full items-center justify-center px-4 lg:w-1/2">
		<div class="w-full max-w-md">
			<!-- Logo -->
			<div class="mb-8 text-center">
				<div class="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary-600 text-2xl font-bold text-white">
					S
				</div>
				<h1 class="text-3xl font-bold text-neutral-900">Svelte Admin</h1>
				<p class="mt-2 text-neutral-500">欢迎回来，请登录您的账号</p>
			</div>

			<!-- Login Form -->
			<form onsubmit={handleLogin} class="space-y-5">
				<!-- Username -->
				<div>
					<label for="username" class="mb-1 block text-sm font-medium text-neutral-700">
						用户名
					</label>
					<div class="relative">
						<Icons.User class="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-neutral-400" />
						<input
							id="username"
							type="text"
							bind:value={username}
							placeholder="请输入用户名"
							required
							class="w-full rounded-lg border border-neutral-200 py-2.5 pl-10 pr-4 focus:border-primary-600 focus:outline-none focus:ring-1 focus:ring-primary-600"
						/>
					</div>
				</div>

				<!-- Password -->
				<div>
					<label for="password" class="mb-1 block text-sm font-medium text-neutral-700">
						密码
					</label>
					<div class="relative">
						<Icons.Lock class="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-neutral-400" />
						<input
							id="password"
							type="password"
							bind:value={password}
							placeholder="请输入密码"
							required
							class="w-full rounded-lg border border-neutral-200 py-2.5 pl-10 pr-4 focus:border-primary-600 focus:outline-none focus:ring-1 focus:ring-primary-600"
						/>
					</div>
				</div>

				<!-- Remember Me & Forgot Password -->
				<div class="flex items-center justify-between">
					<label class="flex items-center gap-2">
						<input type="checkbox" bind:checked={rememberMe} class="rounded" />
						<span class="text-sm text-neutral-600">记住我</span>
					</label>
					<a href="/auth/forgot-password" class="text-sm text-primary-600 hover:text-primary-700">
						忘记密码？
					</a>
				</div>

				<!-- Login Button -->
				<button
					type="submit"
					disabled={loading}
					class="w-full rounded-lg bg-primary-600 py-2.5 font-medium text-white hover:bg-primary-700 disabled:cursor-not-allowed disabled:opacity-60"
				>
					{#if loading}
						<span class="flex items-center justify-center gap-2">
							<Icons.Loader2 class="h-5 w-5 animate-spin" />
							登录中...
						</span>
					{:else}
						登录
					{/if}
				</button>
			</form>

			<!-- Divider -->
			<div class="my-6 flex items-center gap-4">
				<div class="h-px flex-1 bg-neutral-200"></div>
				<span class="text-sm text-neutral-500">或</span>
				<div class="h-px flex-1 bg-neutral-200"></div>
			</div>

			<!-- Social Login -->
			<div class="grid grid-cols-2 gap-3">
				<button class="flex items-center justify-center gap-2 rounded-lg border border-neutral-200 py-2.5 text-sm font-medium hover:bg-neutral-50">
					<Icons.Github class="h-5 w-5" />
					GitHub
				</button>
				<button class="flex items-center justify-center gap-2 rounded-lg border border-neutral-200 py-2.5 text-sm font-medium hover:bg-neutral-50">
					<Icons.Chrome class="h-5 w-5" />
					Google
				</button>
			</div>

			<!-- Register Link -->
			<p class="mt-6 text-center text-sm text-neutral-600">
				还没有账号？
				<a href="/auth/register" class="font-medium text-primary-600 hover:text-primary-700">
					立即注册
				</a>
			</p>
		</div>
	</div>

	<!-- Right: Hero Image -->
	<div class="hidden items-center justify-center bg-gradient-to-br from-primary-600 to-primary-800 lg:flex lg:w-1/2">
		<div class="max-w-md text-center text-white">
			<Icons.LayoutDashboard class="mx-auto mb-6 h-24 w-24" />
			<h2 class="mb-4 text-4xl font-bold">现代化后台管理系统</h2>
			<p class="text-lg text-primary-100">
				基于 SvelteKit 构建，提供极致性能和流畅体验
			</p>
			<div class="mt-8 grid grid-cols-3 gap-8 text-center">
				<div>
					<p class="text-3xl font-bold">99.9%</p>
					<p class="mt-1 text-sm text-primary-200">系统可用性</p>
				</div>
				<div>
					<p class="text-3xl font-bold">1.5s</p>
					<p class="mt-1 text-sm text-primary-200">首屏加载</p>
				</div>
				<div>
					<p class="text-3xl font-bold">10+</p>
					<p class="mt-1 text-sm text-primary-200">核心模块</p>
				</div>
			</div>
		</div>
	</div>
</div>

