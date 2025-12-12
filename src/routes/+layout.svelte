<script lang="ts">
	import '../app.css';
	import { page } from '$app/stores';
	import Sidebar from '$components/layout/Sidebar.svelte';
	import Header from '$components/layout/Header.svelte';
	import { sidebarCollapsed } from '$stores/sidebar';
	
	// 判断是否是认证页面（登录、注册等）
	$: isAuthPage = $page.url.pathname.startsWith('/auth');
</script>

{#if isAuthPage}
	<!-- 认证页面：无布局 -->
	<slot />
{:else}
	<!-- 管理后台：完整布局 -->
	<div class="min-h-screen">
		<Sidebar />
		
		<div
			class="transition-all duration-300"
			style={$sidebarCollapsed 
				? 'margin-left: 4rem;' 
				: 'margin-left: 16rem;'
			}
		>
			<Header />
			
			<!-- Main Content -->
			<main class="mt-16 min-h-[calc(100vh-4rem)]">
				<slot />
			</main>
			
			<!-- Footer -->
			<footer class="border-t bg-white px-6 py-4 text-center text-sm text-neutral-500">
				<p>© 2025 Svelte Admin. All rights reserved.</p>
			</footer>
		</div>
	</div>
{/if}

