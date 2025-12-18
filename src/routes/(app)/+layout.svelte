<script lang="ts">
	import favicon from '$lib/assets/favicon.svg';
	import AppSidebar from '$lib/components/layout/Sidebar/sidebar.svelte';
	import AppHeader from '$lib/components/layout/Header.svelte';
	import * as Sidebar from '$lib/components/ui/sidebar/index.js';

	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<Sidebar.Provider>
	<AppSidebar />
	<Sidebar.Inset>
		<AppHeader />
		<div class="p-2 bg-gray-100">
			{@render children()}
		</div>
	</Sidebar.Inset>
</Sidebar.Provider>
