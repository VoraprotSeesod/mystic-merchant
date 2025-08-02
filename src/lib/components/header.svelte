<script lang="ts">
	import { m } from '$lib/paraglide/messages';
	import Navbar from '$lib/components/navbar.svelte';
</script>

<header class="flex w-full items-center justify-between p-4">
	<a href="/">{m.brand()}</a>
	<Navbar />
</header>
