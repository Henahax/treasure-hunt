<script lang="ts">
	import { resolve } from '$app/paths';
	import Dialog from '#lib/components/Dialog.svelte';
	import {
		isStepCompleted,
		isStepUnlocked,
		treasureHunt
	} from '#lib/state/treasure-hunt.svelte.js';
	import { translator } from '#lib/translator/index.svelte.js';

	const activeHunt = $derived(treasureHunt.active);
	const unlockedSteps = $derived.by(() => {
		if (!activeHunt) return [];

		return activeHunt.steps.flatMap((step, index) =>
			isStepUnlocked(activeHunt, step.id)
				? [{ step, index, completed: isStepCompleted(activeHunt, step.id) }]
				: []
		);
	});
	let dialog = $state<Dialog>();
</script>

{#if activeHunt}
	<button
		type="button"
		class="btn btn-ghost btn-menu"
		aria-label={translator.translate('nav.steps')}
		title={translator.translate('nav.steps')}
		onclick={() => dialog?.open()}
	>
		<i class="fa-solid fa-list-ol"></i>
		<span>{translator.translate('nav.steps')}</span>
	</button>

	<Dialog bind:this={dialog} variant="drawer" labelledBy="steps-title">
		<div class="flex items-center justify-between gap-4">
			<div>
				<h2 id="steps-title" class="text-lg font-bold">
					{translator.translate('steps.unlockedTitle')}
				</h2>
				<p class="text-muted text-xs">{activeHunt.name}</p>
			</div>
			<button
				type="button"
				class="btn btn-neutral btn-icon btn-circle"
				aria-label={translator.translate('steps.close')}
				title={translator.translate('steps.close')}
				onclick={() => dialog?.close()}
			>
				<i class="fa-solid fa-xmark"></i>
			</button>
		</div>

		<div class="step-list divide-y divide-(--app-color-surface)">
			{#each unlockedSteps as { step, index, completed } (step.id)}
				<a
					href={resolve('/treasure-hunt/[treasureHunt]/[step]', {
						treasureHunt: activeHunt.id,
						step: step.id
					})}
					class={['step-link', { completed }]}
					onclick={() => dialog?.close()}
				>
					<span class="step-number">{index + 1}</span>
					<span class="step-copy">
						<span class="text-muted block text-xs">
							{translator.translate(completed ? 'steps.completed' : 'steps.available')}
						</span>
						<strong>{step.title}</strong>
					</span>
					<i class="fa-solid fa-chevron-right step-arrow" aria-hidden="true"></i>
				</a>
			{:else}
				<p class="text-muted py-4">{translator.translate('steps.noneUnlocked')}</p>
			{/each}
		</div>
	</Dialog>
{/if}

<style>
	.step-list {
		min-block-size: 0;
		overflow-y: auto;
	}

	.step-link {
		display: grid;
		grid-template-columns: 2.25rem minmax(0, 1fr) auto;
		align-items: center;
		gap: 0.75rem;
		padding-block: 0.75rem;
		padding-inline: 0.25rem;
		color: inherit;
		text-decoration: none;
		border-radius: var(--app-radius-md);
		transition: background-color var(--app-duration-fast) ease;
	}

	.step-link:is(:hover, :focus-visible) {
		background: var(--app-color-surface);
	}

	.step-link:focus-visible {
		outline: 2px solid var(--app-color-accent);
		outline-offset: -2px;
	}

	.step-link.completed .step-number {
		background: var(--app-color-border);
	}

	.step-number {
		display: grid;
		inline-size: 2.25rem;
		aspect-ratio: 1;
		place-items: center;
		border-radius: var(--app-radius-pill);
		background: var(--app-color-surface);
		font-variant-numeric: tabular-nums;
	}

	.step-copy {
		min-inline-size: 0;
	}

	.step-copy strong {
		display: block;
		overflow-wrap: anywhere;
	}

	.step-arrow {
		color: var(--app-color-text-muted);
		inline-size: 2.25rem;
	}
</style>
