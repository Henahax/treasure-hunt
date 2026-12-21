<script lang="ts">
	import { resolve } from '$app/paths';
	import TreasureHuntActive from '#lib/components/TreasureHuntActive.svelte';
	import { treasureHunts } from '#lib/treasure-hunt-catalog.js';
	import { translator } from '#lib/translator/index.svelte.js';
	const publicTreasureHunts = $derived(treasureHunts.filter((treasureHunt) => treasureHunt.public));
</script>

<TreasureHuntActive />

<section class="flex flex-col gap-5">
	<div>
		<h1 class="text-xl font-bold tracking-tight sm:text-3xl">
			{translator.translate('catalog.title')}
		</h1>
		<p class="text-secondary mt-1 text-sm">{translator.translate('catalog.description')}</p>
	</div>

	<div class="overflow-hidden rounded-xl border border-[var(--app-color-border)]">
		<table class="w-full border-collapse text-sm">
			<caption class="sr-only">{translator.translate('catalog.title')}</caption>
			<thead class="text-muted bg-[var(--app-color-panel)] text-xs">
				<tr>
					<th scope="col" class="px-3 py-2.5 text-left font-semibold">
						{translator.translate('catalog.hunt')}
					</th>
					<th scope="col" class="w-24 px-3 py-2.5 text-right font-semibold">
						{translator.translate('nav.steps')}
					</th>
					<th scope="col" class="w-8 pr-3 pl-0 text-right font-semibold">
						<span class="sr-only">{translator.translate('catalog.open')}</span>
					</th>
				</tr>
			</thead>
			<tbody>
				{#each publicTreasureHunts as treasureHunt (treasureHunt.id)}
					<tr class="hunt-row">
						<th scope="row" class="px-3 py-2 text-left font-normal">
							<a
								href={resolve('/treasure-hunt/[treasureHunt]', {
									treasureHunt: treasureHunt.id
								})}
								class="hunt-link inline-flex max-w-full flex-col rounded-sm"
							>
								<span class="font-semibold">{treasureHunt.name}</span>
								<span class="text-muted line-clamp-1 text-xs">{treasureHunt.description}</span>
							</a>
						</th>
						<td class="px-3 py-2 text-right">
							<span
								class="inline-flex items-center gap-1.5 rounded-full border border-purple-300/20 bg-purple-300/10 px-2 py-1 text-xs font-medium text-purple-100"
							>
								<i class="fa-solid fa-shoe-prints" aria-hidden="true"></i>
								{treasureHunt.steps.length}
							</span>
						</td>
						<td class="w-8 py-2 pr-3 pl-0 text-right">
							<i
								class="hunt-arrow fa-solid fa-chevron-right text-xs text-[var(--app-color-text-subtle)]"
								aria-hidden="true"
							></i>
						</td>
					</tr>
				{/each}
			</tbody>
		</table>
	</div>
</section>

<style>
	.hunt-row {
		position: relative;
		transition: background-color 150ms ease;
	}

	.hunt-row + .hunt-row {
		border-top: 1px solid var(--app-color-border);
	}

	.hunt-row:hover {
		background-color: var(--app-color-hover);
	}

	.hunt-link::after {
		position: absolute;
		inset: 0;
		content: '';
	}

	.hunt-link:hover {
		color: var(--color-purple-200);
	}

	.hunt-link:focus-visible {
		outline: none;
	}

	.hunt-link:focus-visible::after {
		border-radius: 0.5rem;
		outline: 2px solid var(--color-purple-300);
		outline-offset: -2px;
	}

	.hunt-arrow {
		pointer-events: none;
		transition:
			color 150ms ease,
			transform 150ms ease;
	}

	.hunt-row:hover .hunt-arrow,
	.hunt-row:focus-within .hunt-arrow {
		color: var(--color-purple-200);
		transform: translateX(2px);
	}

	@media (prefers-reduced-motion: reduce) {
		.hunt-row,
		.hunt-arrow {
			transition: none;
		}

		.hunt-row:hover .hunt-arrow,
		.hunt-row:focus-within .hunt-arrow {
			transform: none;
		}
	}
</style>
