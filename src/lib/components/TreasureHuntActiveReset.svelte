<script lang="ts">
	import Dialog from '#lib/components/Dialog.svelte';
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
	const dialogTitleId = $derived(`reset-title-${hunt.id}`);
	let dialog = $state<Dialog>();

	function confirmReset() {
		dialog?.close();
		resetTreasureHuntProgress(hunt);
	}
</script>

{#if canReset}
	<button
		type="button"
		class="btn btn-neutral h-12 shrink-0 px-3 text-base max-sm:size-12 max-sm:p-0"
		onclick={() => dialog?.open()}
		aria-label={translator.translate('hunt.reset')}
		title={translator.translate('hunt.reset')}
	>
		<i class="fa-solid fa-rotate-left text-base" aria-hidden="true"></i>
		<span class="text-base max-sm:hidden">{translator.translate('hunt.reset')}</span>
	</button>

	<Dialog bind:this={dialog} variant="modal" labelledBy={dialogTitleId}>
		<h2 id={dialogTitleId} class="text-lg font-bold">
			{translator.translate('hunt.reset')}
		</h2>
		<p class="text-secondary text-sm leading-relaxed">
			{translator.translate('hunt.resetConfirm', { name: hunt.name })}
		</p>
		<div class="flex justify-end gap-2">
			<!-- svelte-ignore a11y_autofocus -->
			<button type="button" class="btn btn-neutral" autofocus onclick={() => dialog?.close()}>
				{translator.translate('actions.cancel')}
			</button>
			<button type="button" class="btn btn-primary" onclick={confirmReset}>
				{translator.translate('hunt.reset')}
			</button>
		</div>
	</Dialog>
{/if}
