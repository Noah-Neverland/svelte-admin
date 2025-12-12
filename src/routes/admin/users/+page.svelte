<script lang="ts">
	import * as Icons from 'lucide-svelte';
	import { cn } from '$utils/cn';
	
	// Mock data
	const users = Array.from({ length: 10 }, (_, i) => ({
		id: i + 1,
		username: `user${i + 1}`,
		email: `user${i + 1}@example.com`,
		phone: `138****${1000 + i}`,
		role: i % 3 === 0 ? '管理员' : i % 3 === 1 ? '运营' : '普通用户',
		status: i % 4 !== 0 ? 1 : 0,
		createdAt: '2025-01-01'
	}));
</script>

<svelte:head>
	<title>用户管理 - Svelte Admin</title>
</svelte:head>

<div class="page-container">
	<!-- Page Header -->
	<div class="mb-6 flex items-center justify-between">
		<div>
			<h1 class="text-2xl font-bold text-neutral-900">用户管理</h1>
			<p class="mt-1 text-sm text-neutral-500">管理系统用户信息</p>
		</div>
		<button class="flex items-center gap-2 rounded-lg bg-primary-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-primary-700">
			<Icons.Plus class="h-4 w-4" />
			新增用户
		</button>
	</div>

	<!-- Filters -->
	<div class="card mb-6 p-4">
		<div class="grid gap-4 md:grid-cols-4">
			<div>
				<label class="mb-1 block text-sm font-medium text-neutral-700">用户名</label>
				<input
					type="text"
					placeholder="搜索用户名"
					class="w-full rounded-lg border border-neutral-200 px-3 py-2 text-sm focus:border-primary-600 focus:outline-none focus:ring-1 focus:ring-primary-600"
				/>
			</div>
			<div>
				<label class="mb-1 block text-sm font-medium text-neutral-700">角色</label>
				<select class="w-full rounded-lg border border-neutral-200 px-3 py-2 text-sm focus:border-primary-600 focus:outline-none focus:ring-1 focus:ring-primary-600">
					<option value="">全部</option>
					<option>管理员</option>
					<option>运营</option>
					<option>普通用户</option>
				</select>
			</div>
			<div>
				<label class="mb-1 block text-sm font-medium text-neutral-700">状态</label>
				<select class="w-full rounded-lg border border-neutral-200 px-3 py-2 text-sm focus:border-primary-600 focus:outline-none focus:ring-1 focus:ring-primary-600">
					<option value="">全部</option>
					<option>启用</option>
					<option>禁用</option>
				</select>
			</div>
			<div class="flex items-end gap-2">
				<button class="flex-1 rounded-lg bg-primary-600 px-4 py-2 text-sm font-medium text-white hover:bg-primary-700">
					搜索
				</button>
				<button class="rounded-lg border border-neutral-200 px-4 py-2 text-sm font-medium hover:bg-neutral-50">
					重置
				</button>
			</div>
		</div>
	</div>

	<!-- User Table -->
	<div class="card overflow-hidden">
		<div class="overflow-x-auto">
			<table class="w-full">
				<thead class="bg-neutral-50">
					<tr>
						<th class="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">
							<input type="checkbox" class="rounded" />
						</th>
						<th class="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">ID</th>
						<th class="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">用户名</th>
						<th class="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">邮箱</th>
						<th class="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">手机号</th>
						<th class="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">角色</th>
						<th class="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">状态</th>
						<th class="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">注册时间</th>
						<th class="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">操作</th>
					</tr>
				</thead>
				<tbody class="divide-y bg-white">
					{#each users as user}
						<tr class="hover:bg-neutral-50">
							<td class="px-6 py-4 whitespace-nowrap">
								<input type="checkbox" class="rounded" />
							</td>
							<td class="px-6 py-4 whitespace-nowrap text-sm text-neutral-900">{user.id}</td>
							<td class="px-6 py-4 whitespace-nowrap">
								<div class="flex items-center gap-2">
									<div class="flex h-8 w-8 items-center justify-center rounded-full bg-primary-100 text-xs font-medium text-primary-600">
										{user.username.charAt(0).toUpperCase()}
									</div>
									<span class="text-sm font-medium text-neutral-900">{user.username}</span>
								</div>
							</td>
							<td class="px-6 py-4 whitespace-nowrap text-sm text-neutral-500">{user.email}</td>
							<td class="px-6 py-4 whitespace-nowrap text-sm text-neutral-500">{user.phone}</td>
							<td class="px-6 py-4 whitespace-nowrap">
								<span class={cn(
									'inline-flex rounded-full px-2 py-1 text-xs font-medium',
									user.role === '管理员' ? 'bg-primary-100 text-primary-700' :
									user.role === '运营' ? 'bg-blue-100 text-blue-700' :
									'bg-neutral-100 text-neutral-700'
								)}>
									{user.role}
								</span>
							</td>
							<td class="px-6 py-4 whitespace-nowrap">
								<span class={cn(
									'inline-flex rounded-full px-2 py-1 text-xs font-medium',
									user.status === 1 ? 'bg-success/10 text-success' : 'bg-error/10 text-error'
								)}>
									{user.status === 1 ? '启用' : '禁用'}
								</span>
							</td>
							<td class="px-6 py-4 whitespace-nowrap text-sm text-neutral-500">{user.createdAt}</td>
							<td class="px-6 py-4 whitespace-nowrap text-sm">
								<div class="flex items-center gap-2">
									<button class="text-primary-600 hover:text-primary-700">
										<Icons.Edit class="h-4 w-4" />
									</button>
									<button class="text-error hover:text-error/80">
										<Icons.Trash2 class="h-4 w-4" />
									</button>
								</div>
							</td>
						</tr>
					{/each}
				</tbody>
			</table>
		</div>

		<!-- Pagination -->
		<div class="flex items-center justify-between border-t px-6 py-4">
			<div class="text-sm text-neutral-500">
				显示 1-10 / 共 100 条
			</div>
			<div class="flex items-center gap-2">
				<button class="rounded-lg border px-3 py-1.5 text-sm hover:bg-neutral-50" disabled>
					上一页
				</button>
				<button class="rounded-lg bg-primary-600 px-3 py-1.5 text-sm text-white">1</button>
				<button class="rounded-lg border px-3 py-1.5 text-sm hover:bg-neutral-50">2</button>
				<button class="rounded-lg border px-3 py-1.5 text-sm hover:bg-neutral-50">3</button>
				<button class="rounded-lg border px-3 py-1.5 text-sm hover:bg-neutral-50">
					下一页
				</button>
			</div>
		</div>
	</div>
</div>

