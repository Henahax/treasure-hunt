<script lang="ts">
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import {
		getNextTreasureHuntStep,
		isStepCompleted,
		setActiveTreasureHunt,
		treasureHunt,
		unlockTreasureHunt
	} from '#lib/state/treasure-hunt.svelte.js';
	import ResetActiveTreasureHunt from '#lib/components/TreasureHuntActiveReset.svelte';
	import { treasureHunts } from '#lib/treasure-hunt-catalog.js';
	import { translator } from '#lib/translator/index.svelte.js';

	import type { PageProps } from './$types';
	let { params }: PageProps = $props();
	const selectedTreasureHunt = $derived(
		treasureHunts.find((hunt) => hunt.id === params.treasureHunt.toLowerCase()) ?? null
	);
	const firstStep = $derived(selectedTreasureHunt?.steps[0] ?? null);
	const hasProgress = $derived(
		selectedTreasureHunt?.steps.some((step) => isStepCompleted(selectedTreasureHunt, step.id)) ??
			false
	);

	$effect(() => {
		if (!treasureHunt.progressLoaded || !selectedTreasureHunt) return;
		unlockTreasureHunt(selectedTreasureHunt);
	});

	async function startTreasureHunt() {
		if (!selectedTreasureHunt) return;

		const nextStep = getNextTreasureHuntStep(selectedTreasureHunt) ?? firstStep;
		if (!nextStep) return;

		setActiveTreasureHunt(selectedTreasureHunt);
		await goto(
			resolve('/treasure-hunt/[treasureHunt]/[step]', {
				treasureHunt: selectedTreasureHunt.id,
				step: nextStep.id
			})
		);
	}
</script>

{#if selectedTreasureHunt}
	<div class="flex flex-col gap-5">
		{#if selectedTreasureHunt.picture}
			<img
				src={selectedTreasureHunt.picture}
				alt={selectedTreasureHunt.name}
				class="aspect-3/2 w-full rounded-md object-cover"
				fetchpriority="high"
			/>
		{/if}

		<div class="flex flex-col gap-2">
			<h1 class="text-3xl font-bold">{selectedTreasureHunt.name}</h1>
			<p class="text-secondary leading-relaxed">{selectedTreasureHunt.description}</p>
		</div>

		<div class="flex w-full items-center gap-2">
			<button
				class="btn btn-primary h-12 min-w-0 flex-1 gap-2 px-3 text-base"
				onclick={startTreasureHunt}
				disabled={!firstStep}
			>
				<i class="fa-solid fa-play text-base" aria-hidden="true"></i>
				<span class="text-base">
					{translator.translate(
						treasureHunt.active?.id === selectedTreasureHunt.id || hasProgress
							? 'hunt.continue'
							: 'hunt.start'
					)}
				</span>
			</button>
			<ResetActiveTreasureHunt hunt={selectedTreasureHunt} />
		</div>
	</div>
{:else}
	<p>{translator.translate('hunt.notFound')}</p>
{/if}
