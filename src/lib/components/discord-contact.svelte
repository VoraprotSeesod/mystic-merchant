<script lang="ts">
	import { Button } from '$lib/components/ui/button/index.js';
	import { m } from '$lib/paraglide/messages.js';
</script>

<section
	class="flex flex-col items-center justify-center bg-[#8a93f8] py-2 text-center sm:flex-row dark:bg-[#5865F2]"
>
	<p class="mb-2 sm:mr-2 sm:mb-0">{m.contact_discord()}</p>
	<Button
		class="w-[80%] sm:w-fit"
		href="https://discord.gg/wfE9wvkG"
		target="_blank"
		variant="secondary">{m.click_here()}</Button
	>
</section>
