<script lang="ts">
	import { resolve } from '$app/paths';
	import TreasureHuntActive from '#lib/components/TreasureHuntActive.svelte';
	import { treasureHunt } from '#lib/state/treasure-hunt.svelte.js';
	import { treasureHunts } from '#lib/treasure-hunt-catalog.js';
	import { translator } from '#lib/translator/index.svelte.js';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const activeHunt = $derived(
		treasureHunt.progressLoaded
			? treasureHunt.active
			: (treasureHunts.find((hunt) => hunt.id === data.initialActiveHuntId) ?? null)
	);
	const visibleTreasureHunts = $derived(
		treasureHunts.filter(
			(hunt) => hunt.public || treasureHunt.unlockedPrivateHuntIds.includes(hunt.id)
		)
	);
</script>

<TreasureHuntActive hunt={activeHunt} />

<section class="flex flex-col gap-5">
	<div>
		<h1 class="text-xl font-bold tracking-tight sm:text-3xl">
			{translator.translate('catalog.title')}
		</h1>
		<p class="text-secondary mt-1 text-sm">{translator.translate('catalog.description')}</p>
	</div>

	<ul class="divide-y divide-(--app-color-border) overflow-hidden rounded-xl border border-(--app-color-border)">
		{#each visibleTreasureHunts as hunt (hunt.id)}
			<li class="hunt-item">
				<a
					href={resolve('/treasure-hunt/[treasureHunt]', {
						treasureHunt: hunt.id
					})}
					class="hunt-link flex items-center gap-3 p-3"
				>
					{#if hunt.picture}
						<img
							src={hunt.picture}
							alt=""
							class="size-14 shrink-0 rounded-lg bg-(--app-color-panel) object-cover"
							loading="lazy"
						/>
					{:else}
						<span
							class="grid size-14 shrink-0 place-items-center rounded-lg bg-(--app-color-panel) text-(--app-color-text-muted)"
							aria-hidden="true"
						>
							<i class="fa-regular fa-map text-lg"></i>
						</span>
					{/if}

					<span class="min-w-0 flex-1">
						<span class="hunt-title flex items-center gap-1.5 text-sm font-semibold">
							<span class="truncate">{hunt.name}</span>
							{#if !hunt.public}
								<i
									class="fa-solid fa-lock-open shrink-0 text-xs text-(--app-color-accent)"
									aria-hidden="true"
								></i>
							{/if}
						</span>
						<span class="text-muted mt-0.5 line-clamp-2 block text-xs">
							{hunt.description}
						</span>
					</span>

					<span class="flex shrink-0 flex-col items-stretch gap-1">
						<span
							class="badge-accent catalog-tag"
							aria-label={translator.translate('catalog.language', {
								language: hunt.language.toUpperCase()
							})}
							title={translator.translate('catalog.language', {
								language: hunt.language.toUpperCase()
							})}
						>
							<i class="fa-solid fa-globe" aria-hidden="true"></i>
							{hunt.language.toUpperCase()}
						</span>
						<span
							class="badge-accent catalog-tag"
							aria-label={translator.translate('catalog.stepsCount', {
								count: hunt.steps.length
							})}
							title={translator.translate('catalog.stepsCount', {
								count: hunt.steps.length
							})}
						>
							<i class="fa-solid fa-shoe-prints" aria-hidden="true"></i>
							{hunt.steps.length}
						</span>
					</span>

					<i
						class="hunt-arrow fa-solid fa-chevron-right shrink-0 text-xs text-(--app-color-text-subtle)"
						aria-hidden="true"
					></i>
				</a>
			</li>
		{/each}
	</ul>
</section>

<style>
	.catalog-tag {
		width: 3rem;
		justify-content: center;
		padding: 0.125rem 0.25rem;
		font-size: 0.65rem;
	}

	.hunt-link {
		transition: background-color 150ms ease;
	}

	.hunt-link:hover {
		background-color: var(--app-color-hover);
	}

	.hunt-link:hover .hunt-title {
		color: var(--app-color-accent);
	}

	.hunt-link:focus-visible {
		outline: 2px solid var(--app-color-accent);
		outline-offset: -2px;
	}

	.hunt-arrow {
		transition:
			color 150ms ease,
			transform 150ms ease;
	}

	.hunt-link:hover .hunt-arrow,
	.hunt-link:focus-visible .hunt-arrow {
		color: var(--app-color-accent);
		transform: translateX(2px);
	}

	@media (prefers-reduced-motion: reduce) {
		.hunt-link,
		.hunt-arrow {
			transition: none;
		}

		.hunt-link:hover .hunt-arrow,
		.hunt-link:focus-visible .hunt-arrow {
			transform: none;
		}
	}
</style>
