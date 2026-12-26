<script lang="ts">
	import { resolve } from '$app/paths';
	import { translator } from '#lib/translator/index.svelte.js';
	import { treasureHunt } from '#lib/state/treasure-hunt.svelte.js';
</script>

{#if treasureHunt.active}
	<a
		href={resolve('/treasure-hunt/[treasureHunt]', {
			treasureHunt: treasureHunt.active.id
		})}
		class="btn btn-primary h-12 min-w-0 flex-1 justify-start gap-2 px-3 py-2 text-base"
	>
		<i class="fa-solid fa-play shrink-0 text-base" aria-hidden="true"></i>
		<span class="shrink-0 text-xs opacity-75">{translator.translate('nav.continue')}:</span>
		<span class="min-w-0 truncate text-base font-semibold">{treasureHunt.active.name}</span>
	</a>
{/if}
