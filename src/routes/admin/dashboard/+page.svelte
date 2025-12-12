<script lang="ts">
	import * as Icons from 'lucide-svelte';
</script>

<svelte:head>
	<title>仪表盘 - Svelte Admin</title>
</svelte:head>

<div class="page-container">
	<!-- Page Header -->
	<div class="mb-6">
		<h1 class="text-2xl font-bold text-neutral-900">仪表盘</h1>
		<p class="mt-1 text-sm text-neutral-500">欢迎回来，查看您的系统概览</p>
	</div>

	<!-- Stats Cards -->
	<div class="mb-6 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
		<!-- Card 1: Total Users -->
		<div class="card p-6">
			<div class="flex items-center justify-between">
				<div>
					<p class="text-sm font-medium text-neutral-500">总用户数</p>
					<p class="mt-2 text-3xl font-bold text-neutral-900">12,548</p>
					<p class="mt-2 flex items-center text-sm text-success">
						<Icons.TrendingUp class="mr-1 h-4 w-4" />
						<span>+12.5%</span>
						<span class="ml-1 text-neutral-500">vs 上月</span>
					</p>
				</div>
				<div class="flex h-14 w-14 items-center justify-center rounded-full bg-primary-100">
					<Icons.Users class="h-7 w-7 text-primary-600" />
				</div>
			</div>
		</div>

		<!-- Card 2: Active Users -->
		<div class="card p-6">
			<div class="flex items-center justify-between">
				<div>
					<p class="text-sm font-medium text-neutral-500">活跃用户</p>
					<p class="mt-2 text-3xl font-bold text-neutral-900">8,342</p>
					<p class="mt-2 flex items-center text-sm text-success">
						<Icons.TrendingUp class="mr-1 h-4 w-4" />
						<span>+8.2%</span>
						<span class="ml-1 text-neutral-500">vs 上月</span>
					</p>
				</div>
				<div class="flex h-14 w-14 items-center justify-center rounded-full bg-success/10">
					<Icons.UserCheck class="h-7 w-7 text-success" />
				</div>
			</div>
		</div>

		<!-- Card 3: Revenue -->
		<div class="card p-6">
			<div class="flex items-center justify-between">
				<div>
					<p class="text-sm font-medium text-neutral-500">本月收入</p>
					<p class="mt-2 text-3xl font-bold text-neutral-900">¥98,542</p>
					<p class="mt-2 flex items-center text-sm text-error">
						<Icons.TrendingDown class="mr-1 h-4 w-4" />
						<span>-3.1%</span>
						<span class="ml-1 text-neutral-500">vs 上月</span>
					</p>
				</div>
				<div class="flex h-14 w-14 items-center justify-center rounded-full bg-amber-100">
					<Icons.DollarSign class="h-7 w-7 text-amber-600" />
				</div>
			</div>
		</div>

		<!-- Card 4: Orders -->
		<div class="card p-6">
			<div class="flex items-center justify-between">
				<div>
					<p class="text-sm font-medium text-neutral-500">待处理任务</p>
					<p class="mt-2 text-3xl font-bold text-neutral-900">24</p>
					<p class="mt-2 flex items-center text-sm text-warning">
						<Icons.AlertCircle class="mr-1 h-4 w-4" />
						<span>需要处理</span>
					</p>
				</div>
				<div class="flex h-14 w-14 items-center justify-center rounded-full bg-red-100">
					<Icons.AlertTriangle class="h-7 w-7 text-error" />
				</div>
			</div>
		</div>
	</div>

	<!-- Charts Row -->
	<div class="mb-6 grid gap-6 lg:grid-cols-2">
		<!-- Chart 1: User Growth -->
		<div class="card p-6">
			<div class="mb-4 flex items-center justify-between">
				<h2 class="text-lg font-semibold text-neutral-900">用户增长趋势</h2>
				<select class="rounded-lg border border-neutral-200 px-3 py-1.5 text-sm">
					<option>最近 7 天</option>
					<option>最近 30 天</option>
					<option>最近 90 天</option>
				</select>
			</div>
			<div class="flex h-64 items-center justify-center bg-neutral-50 rounded-lg">
				<p class="text-sm text-neutral-500">图表区域（集成 ECharts 或 Chart.js）</p>
			</div>
		</div>

		<!-- Chart 2: Traffic Sources -->
		<div class="card p-6">
			<div class="mb-4">
				<h2 class="text-lg font-semibold text-neutral-900">流量来源</h2>
			</div>
			<div class="space-y-4">
				<div>
					<div class="mb-1 flex items-center justify-between text-sm">
						<span class="text-neutral-600">直接访问</span>
						<span class="font-medium text-neutral-900">45%</span>
					</div>
					<div class="h-2 overflow-hidden rounded-full bg-neutral-200">
						<div class="h-full w-[45%] bg-primary-600"></div>
					</div>
				</div>
				<div>
					<div class="mb-1 flex items-center justify-between text-sm">
						<span class="text-neutral-600">搜索引擎</span>
						<span class="font-medium text-neutral-900">30%</span>
					</div>
					<div class="h-2 overflow-hidden rounded-full bg-neutral-200">
						<div class="h-full w-[30%] bg-success"></div>
					</div>
				</div>
				<div>
					<div class="mb-1 flex items-center justify-between text-sm">
						<span class="text-neutral-600">社交媒体</span>
						<span class="font-medium text-neutral-900">15%</span>
					</div>
					<div class="h-2 overflow-hidden rounded-full bg-neutral-200">
						<div class="h-full w-[15%] bg-info"></div>
					</div>
				</div>
				<div>
					<div class="mb-1 flex items-center justify-between text-sm">
						<span class="text-neutral-600">其他</span>
						<span class="font-medium text-neutral-900">10%</span>
					</div>
					<div class="h-2 overflow-hidden rounded-full bg-neutral-200">
						<div class="h-full w-[10%] bg-warning"></div>
					</div>
				</div>
			</div>
		</div>
	</div>

	<!-- Recent Activities -->
	<div class="card">
		<div class="border-b px-6 py-4">
			<h2 class="text-lg font-semibold text-neutral-900">最近活动</h2>
		</div>
		<div class="divide-y">
			{#each Array(5) as _, i}
				<div class="flex items-center gap-4 px-6 py-4 hover:bg-neutral-50">
					<div class="flex h-10 w-10 items-center justify-center rounded-full bg-primary-100">
						<Icons.User class="h-5 w-5 text-primary-600" />
					</div>
					<div class="flex-1">
						<p class="text-sm font-medium text-neutral-900">用户 user{i + 1} 注册了账号</p>
						<p class="text-xs text-neutral-500">{i + 1} 小时前</p>
					</div>
					<button class="rounded-lg border px-3 py-1.5 text-sm font-medium hover:bg-neutral-50">
						查看详情
					</button>
				</div>
			{/each}
		</div>
	</div>
</div>

