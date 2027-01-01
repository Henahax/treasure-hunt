<script lang="ts">
	import { goto } from '$app/navigation';
	import { translator } from '#lib/translator/index.svelte.js';
	import { resolve } from '$app/paths';
	import {
		isStepCompleted,
		resetTreasureHuntProgress,
		treasureHunt
	} from '#lib/state/treasure-hunt.svelte.js';
	import { treasureHunts } from '#lib/treasure-hunt-catalog.js';

	import QRInput from '#lib/components/QRInput.svelte';

	import TreasureHuntActive from '#lib/components/TreasureHuntActive.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	let huntCode = $state('');
	let codeError = $state('');
	const activeHunt = $derived(
		treasureHunt.progressLoaded
			? treasureHunt.active
			: (treasureHunts.find((hunt) => hunt.id === data.initialActiveHuntId) ?? null)
	);

	async function submitHuntCode(event: SubmitEvent) {
		event.preventDefault();

		const code = huntCode.trim().toLowerCase();
		const hunt = treasureHunts.find((candidate) => candidate.id === code);

		if (!hunt) {
			codeError = translator.translate('messages.huntCodeNotFound');
			return;
		}

		codeError = '';
		if (
			treasureHunt.active?.id === hunt.id &&
			!hunt.steps.some((step) => isStepCompleted(hunt, step.id))
		) {
			resetTreasureHuntProgress(hunt);
		}
		await goto(resolve('/treasure-hunt/[treasureHunt]', { treasureHunt: hunt.id }));
	}
</script>

<div class="flex flex-col gap-6">
	<h1 class="text-4xl font-bold">{translator.translate('app.title')}</h1>

	<TreasureHuntActive hunt={activeHunt} />

	<form class="flex flex-col gap-2" onsubmit={submitHuntCode}>
		<label for="hunt-code" class="text-muted text-xs font-medium">
			{translator.translate('form.codeLabel')}
		</label>
		<QRInput id="hunt-code" bind:value={huntCode} required />
		{#if codeError}<p class="text-error" role="status">{codeError}</p>{/if}
	</form>

	<a
		href={resolve('treasure-hunts')}
		title={translator.translate('nav.browse')}
		class={[
			'btn min-h-12 text-base font-semibold',
			activeHunt ? 'btn-neutral' : 'btn-primary'
		]}
	>
		<i class="fa-regular fa-compass"></i>
		<span>{translator.translate('nav.browse')}</span>
	</a>
</div>
