<script lang="ts">
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import {
		getNextTreasureHuntStep,
		isStepCompleted,
		resetTreasureHuntProgress,
		setActiveTreasureHunt,
		treasureHunt,
		unlockTreasureHunt
	} from '#lib/state/treasure-hunt.svelte.js';
	import ResetActiveTreasureHunt from '#lib/components/TreasureHuntActiveReset.svelte';
	import StepContentBlocks from '#lib/components/StepContentBlocks.svelte';
	import { treasureHunts } from '#lib/treasure-hunt-catalog.js';
	import { translator } from '#lib/translator/index.svelte.js';

	import type { PageProps } from './$types';
	let { params, data }: PageProps = $props();
	const selectedTreasureHunt = $derived(
		treasureHunts.find((hunt) => hunt.id === params.treasureHunt.toLowerCase()) ?? null
	);
	const firstStep = $derived(selectedTreasureHunt?.steps[0] ?? null);
	const needsLocation = $derived(
		selectedTreasureHunt?.steps.some((step) => step.type === 'location') ?? false
	);
	const recommendsCamera = $derived(
		selectedTreasureHunt?.steps.some((step) => step.type === 'password') ?? false
	);
	const hasProgress = $derived(
		treasureHunt.progressLoaded
			? (selectedTreasureHunt?.steps.some((step) =>
					isStepCompleted(selectedTreasureHunt, step.id)
				) ?? false)
			: data.initialProgressHuntIds.includes(selectedTreasureHunt?.id ?? '')
	);
	const isCompleted = $derived(
		treasureHunt.progressLoaded && selectedTreasureHunt
			? selectedTreasureHunt.steps.every((step) => isStepCompleted(selectedTreasureHunt, step.id))
			: false
	);
	const isActiveHunt = $derived(
		treasureHunt.progressLoaded
			? treasureHunt.active?.id === selectedTreasureHunt?.id
			: data.initialActiveHuntId === selectedTreasureHunt?.id
	);
	const showReset = $derived(
		treasureHunt.progressLoaded ? hasProgress || isActiveHunt : isActiveHunt
	);

	$effect(() => {
		if (!treasureHunt.progressLoaded || !selectedTreasureHunt) return;
		unlockTreasureHunt(selectedTreasureHunt);
	});

	async function startTreasureHunt() {
		if (!selectedTreasureHunt) return;

		const nextStep = isCompleted
			? firstStep
			: (getNextTreasureHuntStep(selectedTreasureHunt) ?? firstStep);
		if (!nextStep) return;

		if (isCompleted) resetTreasureHuntProgress(selectedTreasureHunt);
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
			<div class="step-card flex flex-col gap-2 p-3">
				<div class="flex flex-wrap items-center gap-2">
					<span class="badge-accent">
						<i
							class={selectedTreasureHunt.public ? 'fa-solid fa-earth-europe' : 'fa-solid fa-lock'}
							aria-hidden="true"
						></i>
						{translator.translate(
							selectedTreasureHunt.public ? 'hunt.visibilityPublic' : 'hunt.visibilityPrivate'
						)}
					</span>
					<span
						class="badge-accent"
						aria-label={translator.translate('catalog.language', {
							language: selectedTreasureHunt.language.toUpperCase()
						})}
						title={translator.translate('catalog.language', {
							language: selectedTreasureHunt.language.toUpperCase()
						})}
					>
						<i class="fa-solid fa-globe" aria-hidden="true"></i>
						{selectedTreasureHunt.language.toUpperCase()}
					</span>
				</div>
				{#if needsLocation || recommendsCamera}
					<div class="flex flex-col gap-2 border-t border-(--app-color-border) pt-2">
						<h2 id="permissions-title" class="text-xs font-semibold">
							{translator.translate('permissions.title')}
						</h2>
						<ul class="flex flex-col gap-1.5 text-sm">
							{#if needsLocation}
								<li class="flex items-center justify-between gap-3">
									<span class="flex min-w-0 items-center gap-2">
										<i
											class="fa-solid fa-location-dot text-(--app-color-accent)"
											aria-hidden="true"
										></i>
										<span>{translator.translate('permissions.location')}</span>
									</span>
									<span class="badge-accent permission-status shrink-0">
										<i class="fa-solid fa-exclamation" aria-hidden="true"></i>
										{translator.translate('permissions.required')}
									</span>
								</li>
							{/if}
							{#if recommendsCamera}
								<li class="flex items-center justify-between gap-3">
									<span class="flex min-w-0 items-center gap-2">
										<i class="fa-solid fa-camera text-(--app-color-accent)" aria-hidden="true"></i>
										<span>{translator.translate('permissions.cameraQr')}</span>
									</span>
									<span class="badge-accent permission-status shrink-0">
										<i class="fa-solid fa-plus" aria-hidden="true"></i>
										{translator.translate('permissions.optional')}
									</span>
								</li>
							{/if}
						</ul>
					</div>
				{/if}
			</div>
			<div class="mt-4">
				<StepContentBlocks
					content={selectedTreasureHunt.content}
					title={selectedTreasureHunt.name}
				/>
			</div>
		</div>

		<div class="flex w-full items-center gap-2">
			<button
				class="btn btn-primary h-12 min-w-0 flex-1 gap-2 px-3 text-base"
				onclick={startTreasureHunt}
				disabled={!firstStep}
			>
				<i
					class={isCompleted ? 'fa-solid fa-rotate-right text-base' : 'fa-solid fa-play text-base'}
					aria-hidden="true"
				></i>
				<span class="text-base">
					{translator.translate(
						isCompleted
							? 'hunt.replay'
							: isActiveHunt || hasProgress
								? 'hunt.continue'
								: 'hunt.start'
					)}
				</span>
			</button>
			<ResetActiveTreasureHunt hunt={selectedTreasureHunt} show={showReset} />
		</div>
	</div>
{:else}
	<p>{translator.translate('hunt.notFound')}</p>
{/if}

<style>
	.permission-status {
		padding-block: 0.125rem;
		padding-inline: 0.375rem;
		font-size: 0.6875rem;
	}
</style>
