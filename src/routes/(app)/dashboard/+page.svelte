<script lang="ts">
	import SectionCards from '$lib/components/dashboard/section-cards.svelte';
	// import ChartAreaInteractive from '$lib/components/dashboard';
	// import DataTable from '$lib/components/data-table.svelte';
	import data from './data';
</script>

<div class="flex flex-1 flex-col">
	<div class="@container/main flex flex-1 flex-col gap-2">
		<div class="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
			<SectionCards />
			<div class="px-4 lg:px-6">
				<!-- <ChartAreaInteractive /> -->
			</div>
			<!-- <DataTable {data} /> -->
		</div>
	</div>
</div>
