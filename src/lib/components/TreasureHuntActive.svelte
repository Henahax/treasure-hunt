<script lang="ts">
	import { translator } from '#lib/translator/index.svelte.js';
	import type { TreasureHunt } from '#lib/state/treasure-hunt.svelte.js';

	import TreasureHuntActiveContinue from '#lib/components/TreasureHuntActiveContinue.svelte';
	import TreasureHuntActiveReset from '#lib/components/TreasureHuntActiveReset.svelte';

	let { hunt }: { hunt: TreasureHunt | null } = $props();
</script>

{#if hunt}
	<div class="flex w-full flex-col gap-2">
		<span class="text-xs opacity-75">
			{translator.translate('hunt.active')}
		</span>
		<div class="flex w-full items-center gap-2">
			<TreasureHuntActiveContinue hunt={hunt} />
			<TreasureHuntActiveReset hunt={hunt} />
		</div>
	</div>
{/if}
