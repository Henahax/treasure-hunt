<script lang="ts">
	import { translator } from '#lib/translator/index.svelte.js';
	import {
		isStepCompleted,
		resetTreasureHuntProgress,
		treasureHunt
	} from '#lib/state/treasure-hunt.svelte.js';
	import type { TreasureHunt } from '#lib/state/treasure-hunt.svelte.js';

	let { hunt }: { hunt: TreasureHunt } = $props();
	const hasProgress = $derived(hunt.steps.some((step) => isStepCompleted(hunt, step.id)));
	const canReset = $derived(hasProgress || treasureHunt.active?.id === hunt.id);

	function resetActiveTreasureHunt() {
		if (!window.confirm(translator.translate('hunt.resetConfirm', { name: hunt.name }))) {
			return;
		}

		resetTreasureHuntProgress(hunt);
	}
</script>

{#if canReset}
	<button
		type="button"
		class="btn btn-neutral h-12 shrink-0 px-3 text-base max-sm:size-12 max-sm:rounded-full max-sm:p-0"
		onclick={resetActiveTreasureHunt}
		aria-label={translator.translate('hunt.reset')}
		title={translator.translate('hunt.reset')}
	>
		<i class="fa-solid fa-rotate-left text-base" aria-hidden="true"></i>
		<span class="text-base max-sm:hidden">{translator.translate('hunt.reset')}</span>
	</button>
{/if}
