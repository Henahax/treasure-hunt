<script lang="ts">
	import { resolve } from '$app/paths';
	import { translator } from '#lib/translator/index.svelte.js';
	import type { TreasureHunt } from '#lib/state/treasure-hunt.svelte.js';

	let { hunt }: { hunt: TreasureHunt } = $props();
</script>

<a
	href={resolve('/treasure-hunt/[treasureHunt]', { treasureHunt: hunt.id })}
	class="btn btn-primary h-12 min-w-0 flex-1 gap-2 px-3 py-2 text-base"
	aria-label={`${translator.translate('nav.continue')}: ${hunt.name}`}
	title={`${translator.translate('nav.continue')}: ${hunt.name}`}
>
	<i class="fa-solid fa-play shrink-0 text-base" aria-hidden="true"></i>
	<span class="min-w-0 truncate text-base font-semibold">{hunt.name}</span>
</a>
