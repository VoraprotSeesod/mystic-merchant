{#each Array.from({ length: 30 }, (_, i) => i) as i (i)}
	<div
		class="absolute size-[6px] animate-sparkle rounded-full bg-radial from-[var(--foreground)] from-0% to-[var(--primary)] to-70%"
		style="top: {Math.random() * 100}%; left: {Math.random() * 100}%; animation-delay: {i * 0.2}s;"
	></div>
{/each}
