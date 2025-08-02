<script lang="ts">
	import { m } from '$lib/paraglide/messages';
	import { items } from '$lib/data/items';
	import { Badge } from '$lib/components/ui/badge/index.js';
	import * as Table from '$lib/components/ui/table/index.js';
</script>

<div class="overflow-x-auto">
	<Table.Root class="w-full min-w-[900px] table-auto border-collapse bg-gray-500/20 text-center">
		<Table.Header>
			<Table.Row>
				<Table.Head class="w-[100px] text-center">{m.image()}</Table.Head>
				<Table.Head class="text-center">{m.name()}</Table.Head>
				<Table.Head class="text-center">{m.quantity()}</Table.Head>
				<Table.Head class="text-center">{m.price()}</Table.Head>
				<Table.Head class="text-center">{m.status()}</Table.Head>
			</Table.Row>
		</Table.Header>
		<Table.Body>
			{#each items as item (item)}
				<Table.Row>
					<Table.Cell>
						<img src={item.image} alt={item.name} class="h-full w-full rounded-md object-cover" />
					</Table.Cell>
					<Table.Cell>{item.name}</Table.Cell>
					<Table.Cell>{item.quantity}</Table.Cell>
					<Table.Cell>฿{item.price}</Table.Cell>
					<Table.Cell>
						{#if item.status}
							<Badge>{m.in_stock()}</Badge>
						{:else}
							<Badge variant="secondary">{m.out_of_stock()}</Badge>
						{/if}
					</Table.Cell>
				</Table.Row>
			{/each}
		</Table.Body>
	</Table.Root>
</div>
