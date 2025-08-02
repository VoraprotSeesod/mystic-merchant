<script lang="ts">
	import { Globe, MoonIcon, SunIcon, Monitor } from '@lucide/svelte/icons';
	import { Us, Th } from 'svelte-flag-icons';
	import { m } from '$lib/paraglide/messages';
	import { setLocale, type Locale } from '$lib/paraglide/runtime';
	import { resetMode, setMode } from 'mode-watcher';
	import * as NavigationMenu from '$lib/components/ui/navigation-menu/index.js';
	import * as DropdownMenu from '$lib/components/ui/dropdown-menu/index.js';
	import { buttonVariants } from '$lib/components/ui/button/index.js';

	type Mode = 'light' | 'dark' | 'system';

	let currentMode: Mode = $state('system');

	const setTheme = (mode: Mode): void => {
		if (mode === 'system') {
			resetMode();
		} else {
			setMode(mode);
		}
		currentMode = mode;
	};

	const setLanguage = (language: Locale): void => {
		setLocale(language);
	};
</script>

<nav class="flex justify-around gap-4">
	<NavigationMenu.Root>
		<NavigationMenu.List>
			<NavigationMenu.Item>
				<DropdownMenu.Root>
					<DropdownMenu.Trigger class={`${buttonVariants({ variant: 'ghost' })} cursor-pointer`}>
						<Globe />
					</DropdownMenu.Trigger>
					<DropdownMenu.Content align="end">
						<DropdownMenu.Item class="cursor-pointer" onclick={() => setLanguage('th-th')}
							><Th />ภาษาไทย</DropdownMenu.Item
						>
						<DropdownMenu.Item class="cursor-pointer" onclick={() => setLanguage('en')}
							><Us />English</DropdownMenu.Item
						>
					</DropdownMenu.Content>
				</DropdownMenu.Root>
			</NavigationMenu.Item>
			<NavigationMenu.Item>
				<DropdownMenu.Root>
					<DropdownMenu.Trigger class={`${buttonVariants({ variant: 'ghost' })} cursor-pointer`}>
						{#if currentMode === 'dark'}
							<MoonIcon class="size-4" />
						{:else if currentMode === 'light'}
							<SunIcon class="size-4" />
						{:else}
							<Monitor class="size-4" />
						{/if}
					</DropdownMenu.Trigger>
					<DropdownMenu.Content align="end">
						<DropdownMenu.Item class="cursor-pointer" onclick={() => setTheme('light')}>
							<SunIcon class="size-4" />
							{m.light_mode()}
						</DropdownMenu.Item>
						<DropdownMenu.Item class="cursor-pointer" onclick={() => setTheme('dark')}>
							<MoonIcon class="size-4" />
							{m.dark_mode()}
						</DropdownMenu.Item>
						<DropdownMenu.Item class="cursor-pointer" onclick={() => setTheme('system')}>
							<Monitor class="size-4" />
							{m.system_mode()}
						</DropdownMenu.Item>
					</DropdownMenu.Content>
				</DropdownMenu.Root>
			</NavigationMenu.Item>
		</NavigationMenu.List>
	</NavigationMenu.Root>
</nav>
