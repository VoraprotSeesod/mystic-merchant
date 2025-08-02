<script lang="ts">
	import DiscordContact from '$lib/components/discord-contact.svelte';
	import Items from '$lib/components/items.svelte';
	import Sparkle from '$lib/components/sparkle.svelte';
</script>

<DiscordContact />
<main class="relative flex min-h-[80vh] w-full items-center justify-center overflow-hidden">
	<Sparkle />
	<Items />
</main>
