<script lang="ts">
	import * as Icons from 'lucide-svelte';
</script>

<svelte:head>
	<title>角色权限 - Svelte Admin</title>
</svelte:head>

<div class="page-container">
	<div class="mb-6 flex items-center justify-between">
		<div>
			<h1 class="text-2xl font-bold text-neutral-900">角色权限管理</h1>
			<p class="mt-1 text-sm text-neutral-500">管理系统角色与权限配置</p>
		</div>
		<button class="flex items-center gap-2 rounded-lg bg-primary-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-primary-700">
			<Icons.Plus class="h-4 w-4" />
			新增角色
		</button>
	</div>

	<div class="card p-6">
		<p class="text-center text-neutral-500">角色权限管理页面 - 开发中</p>
	</div>
</div>

