<script lang="ts">
	import { page } from '$app/stores';
	import { cn } from '$utils/cn';
	import { sidebarCollapsed, mobileSidebarOpen } from '$stores/sidebar';
	import { MENU_ITEMS } from '$lib/constants/menu';
	import * as Icons from 'lucide-svelte';
	import { slide } from 'svelte/transition';
	
	let expandedMenus = $state<Set<string>>(new Set());
	
	function toggleMenu(menuId: string) {
		if (expandedMenus.has(menuId)) {
			expandedMenus.delete(menuId);
		} else {
			expandedMenus.add(menuId);
		}
		expandedMenus = expandedMenus; // Trigger reactivity
	}
	
	function getIcon(iconName?: string) {
		if (!iconName) return Icons.Circle;
		return (Icons as any)[iconName] || Icons.Circle;
	}
	
	function isActive(path?: string) {
		if (!path) return false;
		return $page.url.pathname === path;
	}
	
	function hasActiveChild(item: any): boolean {
		if (!item.children) return false;
		return item.children.some((child: any) => 
			child.path && $page.url.pathname.startsWith(child.path)
		);
	}
</script>

<!-- Desktop Sidebar -->
<aside
	class={cn(
		'fixed left-0 top-0 z-40 h-screen bg-neutral-900 text-white transition-all duration-300',
		'hidden lg:block',
		$sidebarCollapsed ? 'w-16' : 'w-64'
	)}
>
	<!-- Logo -->
	<div class="flex h-16 items-center justify-center border-b border-neutral-800 px-4">
		{#if $sidebarCollapsed}
			<div class="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-600 text-xl font-bold">
				S
			</div>
		{:else}
			<div class="flex items-center gap-3">
				<div class="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-600 text-xl font-bold">
					S
				</div>
				<span class="text-lg font-semibold">Svelte Admin</span>
			</div>
		{/if}
	</div>

	<!-- Menu -->
	<nav class="custom-scrollbar h-[calc(100vh-4rem)] overflow-y-auto px-2 py-4">
		<ul class="space-y-1">
			{#each MENU_ITEMS as item (item.id)}
				{#if item.children && item.children.length > 0}
					<!-- 有子菜单的项 -->
					<li>
						<button
							onclick={() => toggleMenu(item.id)}
							class={cn(
								'flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
								'hover:bg-neutral-800',
								hasActiveChild(item) ? 'bg-neutral-800 text-white' : 'text-neutral-400'
							)}
							title={$sidebarCollapsed ? item.name : undefined}
						>
							<svelte:component this={getIcon(item.icon)} class="h-5 w-5 shrink-0" />
							{#if !$sidebarCollapsed}
								<span class="flex-1 text-left">{item.name}</span>
								<svelte:component 
									this={Icons.ChevronDown} 
									class={cn(
										'h-4 w-4 transition-transform',
										expandedMenus.has(item.id) ? 'rotate-180' : ''
									)}
								/>
							{/if}
						</button>
						
						{#if !$sidebarCollapsed && expandedMenus.has(item.id)}
							<ul transition:slide={{ duration: 200 }} class="ml-8 mt-1 space-y-1">
								{#each item.children as child (child.id)}
									<li>
										<a
											href={child.path}
											class={cn(
												'flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors',
												'hover:bg-neutral-800',
												isActive(child.path)
													? 'bg-primary-600 text-white'
													: 'text-neutral-400'
											)}
										>
											{child.name}
										</a>
									</li>
								{/each}
							</ul>
						{/if}
					</li>
				{:else}
					<!-- 普通菜单项 -->
					<li>
						<a
							href={item.path}
							class={cn(
								'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
								'hover:bg-neutral-800',
								isActive(item.path)
									? 'bg-primary-600 text-white'
									: 'text-neutral-400'
							)}
							title={$sidebarCollapsed ? item.name : undefined}
						>
							<svelte:component this={getIcon(item.icon)} class="h-5 w-5 shrink-0" />
							{#if !$sidebarCollapsed}
								<span>{item.name}</span>
							{/if}
							{#if item.meta?.badge && !$sidebarCollapsed}
								<span class="ml-auto rounded-full bg-error px-2 py-0.5 text-xs text-white">
									{item.meta.badge}
								</span>
							{/if}
						</a>
					</li>
				{/if}
			{/each}
		</ul>
	</nav>
</aside>

<!-- Mobile Sidebar (Drawer) -->
{#if $mobileSidebarOpen}
	<div
		class="fixed inset-0 z-50 lg:hidden"
		onclick={() => ($mobileSidebarOpen = false)}
		transition:slide
	>
		<!-- Overlay -->
		<div class="absolute inset-0 bg-black/50" />
		
		<!-- Sidebar -->
		<aside
			class="absolute left-0 top-0 h-full w-64 bg-neutral-900 text-white shadow-xl"
			onclick={(e) => e.stopPropagation()}
		>
			<!-- Logo -->
			<div class="flex h-16 items-center justify-between border-b border-neutral-800 px-4">
				<div class="flex items-center gap-3">
					<div class="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-600 text-xl font-bold">
						S
					</div>
					<span class="text-lg font-semibold">Svelte Admin</span>
				</div>
				<button
					onclick={() => ($mobileSidebarOpen = false)}
					class="text-neutral-400 hover:text-white"
				>
					<Icons.X class="h-6 w-6" />
				</button>
			</div>

			<!-- Menu (same as desktop) -->
			<nav class="custom-scrollbar h-[calc(100vh-4rem)] overflow-y-auto px-2 py-4">
				<ul class="space-y-1">
					{#each MENU_ITEMS as item (item.id)}
						{#if item.children && item.children.length > 0}
							<li>
								<button
									onclick={() => toggleMenu(item.id)}
									class={cn(
										'flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
										'hover:bg-neutral-800',
										hasActiveChild(item) ? 'bg-neutral-800 text-white' : 'text-neutral-400'
									)}
								>
									<svelte:component this={getIcon(item.icon)} class="h-5 w-5 shrink-0" />
									<span class="flex-1 text-left">{item.name}</span>
									<svelte:component 
										this={Icons.ChevronDown} 
										class={cn(
											'h-4 w-4 transition-transform',
											expandedMenus.has(item.id) ? 'rotate-180' : ''
										)}
									/>
								</button>
								
								{#if expandedMenus.has(item.id)}
									<ul transition:slide={{ duration: 200 }} class="ml-8 mt-1 space-y-1">
										{#each item.children as child (child.id)}
											<li>
												<a
													href={child.path}
													onclick={() => ($mobileSidebarOpen = false)}
													class={cn(
														'flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors',
														'hover:bg-neutral-800',
														isActive(child.path)
															? 'bg-primary-600 text-white'
															: 'text-neutral-400'
													)}
												>
													{child.name}
												</a>
											</li>
										{/each}
									</ul>
								{/if}
							</li>
						{:else}
							<li>
								<a
									href={item.path}
									onclick={() => ($mobileSidebarOpen = false)}
									class={cn(
										'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
										'hover:bg-neutral-800',
										isActive(item.path)
											? 'bg-primary-600 text-white'
											: 'text-neutral-400'
									)}
								>
									<svelte:component this={getIcon(item.icon)} class="h-5 w-5 shrink-0" />
									<span>{item.name}</span>
									{#if item.meta?.badge}
										<span class="ml-auto rounded-full bg-error px-2 py-0.5 text-xs text-white">
											{item.meta.badge}
										</span>
									{/if}
								</a>
							</li>
						{/if}
					{/each}
				</ul>
			</nav>
		</aside>
	</div>
{/if}

