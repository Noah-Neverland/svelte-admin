<script lang="ts">
	import { cn } from '$utils/cn';
	import { sidebarCollapsed, toggleSidebar, toggleMobileSidebar } from '$stores/sidebar';
	import { currentUser } from '$stores/user';
	import * as Icons from 'lucide-svelte';
	
	let userMenuOpen = $state(false);
	let notificationOpen = $state(false);
	
	// Mock user data
	const user = $currentUser || {
		username: 'Admin',
		email: 'admin@example.com',
		avatar: undefined
	};
	
	function handleLogout() {
		// TODO: 实现登出逻辑
		console.log('Logout');
	}
</script>

<header
	class={cn(
		'fixed top-0 z-30 flex h-16 items-center justify-between border-b bg-white px-4 transition-all duration-300',
		'lg:left-64',
		$sidebarCollapsed ? 'lg:left-16' : 'lg:left-64'
	)}
	style={$sidebarCollapsed ? 'width: calc(100% - 4rem);' : 'width: calc(100% - 16rem);'}
>
	<!-- Left: Mobile Menu + Breadcrumb -->
	<div class="flex items-center gap-4">
		<!-- Mobile Menu Button -->
		<button
			onclick={toggleMobileSidebar}
			class="text-neutral-600 hover:text-neutral-900 lg:hidden"
			aria-label="打开菜单"
		>
			<Icons.Menu class="h-6 w-6" />
		</button>
		
		<!-- Desktop Collapse Button -->
		<button
			onclick={toggleSidebar}
			class="hidden text-neutral-600 hover:text-neutral-900 lg:block"
			aria-label="折叠侧边栏"
		>
			{#if $sidebarCollapsed}
				<Icons.PanelLeftOpen class="h-5 w-5" />
			{:else}
				<Icons.PanelLeftClose class="h-5 w-5" />
			{/if}
		</button>

		<!-- Breadcrumb -->
		<nav class="hidden items-center gap-2 text-sm md:flex">
			<a href="/admin" class="text-neutral-500 hover:text-neutral-900">首页</a>
			<Icons.ChevronRight class="h-4 w-4 text-neutral-400" />
			<span class="font-medium text-neutral-900">仪表盘</span>
		</nav>
	</div>

	<!-- Right: Actions -->
	<div class="flex items-center gap-2">
		<!-- Search (Hidden on mobile) -->
		<button
			class="hidden rounded-lg p-2 text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900 md:block"
			aria-label="搜索"
		>
			<Icons.Search class="h-5 w-5" />
		</button>

		<!-- Notifications -->
		<div class="relative">
			<button
				onclick={() => (notificationOpen = !notificationOpen)}
				class="relative rounded-lg p-2 text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900"
				aria-label="通知"
			>
				<Icons.Bell class="h-5 w-5" />
				<span class="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-error"></span>
			</button>

			{#if notificationOpen}
				<div
					class="absolute right-0 top-12 w-80 rounded-lg border bg-white shadow-lg"
					onclick={(e) => e.stopPropagation()}
				>
					<div class="border-b px-4 py-3">
						<h3 class="font-semibold">通知</h3>
					</div>
					<div class="max-h-96 overflow-y-auto">
						<div class="px-4 py-3 hover:bg-neutral-50">
							<p class="text-sm font-medium">系统更新</p>
							<p class="text-xs text-neutral-500">系统将在今晚 22:00 进行维护</p>
							<p class="mt-1 text-xs text-neutral-400">2 小时前</p>
						</div>
						<div class="px-4 py-3 hover:bg-neutral-50">
							<p class="text-sm font-medium">新用户注册</p>
							<p class="text-xs text-neutral-500">用户 zhang123 已注册</p>
							<p class="mt-1 text-xs text-neutral-400">5 小时前</p>
						</div>
					</div>
					<div class="border-t px-4 py-2 text-center">
						<button class="text-sm text-primary-600 hover:text-primary-700">
							查看全部
						</button>
					</div>
				</div>
			{/if}
		</div>

		<!-- Theme Toggle (Optional) -->
		<button
			class="hidden rounded-lg p-2 text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900 lg:block"
			aria-label="切换主题"
		>
			<Icons.Moon class="h-5 w-5" />
		</button>

		<!-- Fullscreen -->
		<button
			class="hidden rounded-lg p-2 text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900 lg:block"
			onclick={() => document.documentElement.requestFullscreen()}
			aria-label="全屏"
		>
			<Icons.Maximize class="h-5 w-5" />
		</button>

		<!-- User Menu -->
		<div class="relative">
			<button
				onclick={() => (userMenuOpen = !userMenuOpen)}
				class="flex items-center gap-2 rounded-lg p-1.5 hover:bg-neutral-100"
			>
				{#if user.avatar}
					<img src={user.avatar} alt={user.username} class="h-8 w-8 rounded-full" />
				{:else}
					<div class="flex h-8 w-8 items-center justify-center rounded-full bg-primary-600 text-sm font-medium text-white">
						{user.username.charAt(0).toUpperCase()}
					</div>
				{/if}
				<span class="hidden text-sm font-medium md:block">{user.username}</span>
				<Icons.ChevronDown class="hidden h-4 w-4 md:block" />
			</button>

			{#if userMenuOpen}
				<div
					class="absolute right-0 top-12 w-48 rounded-lg border bg-white shadow-lg"
					onclick={(e) => e.stopPropagation()}
				>
					<div class="border-b px-4 py-3">
						<p class="text-sm font-medium">{user.username}</p>
						<p class="text-xs text-neutral-500">{user.email}</p>
					</div>
					<div class="py-2">
						<a
							href="/admin/profile"
							class="flex items-center gap-2 px-4 py-2 text-sm hover:bg-neutral-50"
						>
							<Icons.User class="h-4 w-4" />
							个人中心
						</a>
						<a
							href="/admin/settings"
							class="flex items-center gap-2 px-4 py-2 text-sm hover:bg-neutral-50"
						>
							<Icons.Settings class="h-4 w-4" />
							设置
						</a>
					</div>
					<div class="border-t py-2">
						<button
							onclick={handleLogout}
							class="flex w-full items-center gap-2 px-4 py-2 text-sm text-error hover:bg-neutral-50"
						>
							<Icons.LogOut class="h-4 w-4" />
							登出
						</button>
					</div>
				</div>
			{/if}
		</div>
	</div>
</header>

<!-- Click outside to close dropdowns -->
<svelte:window
	onclick={() => {
		userMenuOpen = false;
		notificationOpen = false;
	}}
/>

