<script lang="ts">
	import { onMount } from 'svelte';
	import { afterNavigate, onNavigate } from '$app/navigation';
	import { page } from '$app/state';
	import '@fontsource-variable/fraunces';
	import '@fortawesome/fontawesome-free/css/fontawesome.min.css';
	import '@fortawesome/fontawesome-free/css/solid.min.css';
	import '@fortawesome/fontawesome-free/css/regular.min.css';
	import './layout.css';
	import favicon from '#lib/assets/favicon.svg';

	import { translator } from '#lib/translator/index.svelte.js';
	import { resolve } from '$app/paths';
	import TreasureHuntSteps from '#lib/components/TreasureHuntSteps.svelte';
	import { initializeTreasureHuntState, treasureHunt } from '#lib/state/treasure-hunt.svelte.js';
	import { treasureHunts } from '#lib/treasure-hunt-catalog.js';
	import type { LayoutProps } from './$types';

	let { children, data }: LayoutProps = $props();
	const isHome = $derived(page.route.id === '/');
	const isBrowse = $derived(page.route.id === '/treasure-hunts');
	const isTreasureHuntOverview = $derived(page.route.id === '/treasure-hunt/[treasureHunt]');
	const isTreasureHuntStep = $derived(page.route.id === '/treasure-hunt/[treasureHunt]/[step]');
	const activeHunt = $derived(
		treasureHunt.progressLoaded
			? treasureHunt.active
			: (treasureHunts.find((hunt) => hunt.id === data.initialActiveHuntId) ?? null)
	);
	const isActiveHuntOverview = $derived(
		isTreasureHuntOverview && page.params.treasureHunt?.toLowerCase() === activeHunt?.id
	);
	onMount(() => initializeTreasureHuntState(treasureHunts));

	afterNavigate(({ to }) => {
		const url = to?.url;
		const controller = navigator.serviceWorker?.controller;
		if (url && controller) {
			controller.postMessage({ type: 'CACHE_NAVIGATION', url: url.href });
		}
	});

	onNavigate((navigation) => {
		if (navigation.shallow) return;
		if (!document.startViewTransition) return;

		return new Promise<void>((resolveTransition) => {
			try {
				const transition = document.startViewTransition(() => {
					resolveTransition();
					return navigation.complete;
				});

				void transition.ready.catch(resolveTransition);
				void transition.finished.catch(() => {});
			} catch {
				resolveTransition();
			}
		});
	});

	$effect(() => {
		document.documentElement.lang = translator.locale;
	});
</script>

<svelte:head>
	<title>{translator.translate('app.title')}</title>
	<link rel="icon" href={favicon} />
</svelte:head>

<header class="flex px-4">
	<nav class="mx-auto flex max-w-7xl grow items-center justify-between gap-8">
		<a
			id="title"
			class="btn btn-ghost h-full text-xl"
			href={resolve('/')}
			aria-label={translator.translate('app.title')}
		>
			<i class="fa-solid fa-map"></i>
			<span>{translator.translate('app.title')}</span>
		</a>
		<ul>
			<li class="sm:hidden">
				<a
					href={resolve('/')}
					class="btn btn-ghost btn-menu"
					aria-current={isHome ? 'page' : undefined}
				>
					<i class="fa-solid fa-house"></i>
					<span>{translator.translate('nav.home')}</span>
				</a>
			</li>
			<li>
				{#if activeHunt && isTreasureHuntStep}
					<TreasureHuntSteps />
				{:else if activeHunt && isActiveHuntOverview}
					<a href="#content" class="btn btn-ghost btn-menu" aria-current="page">
						<i class="fa-solid fa-arrow-up" aria-hidden="true"></i>
						<span>{translator.translate('nav.overview')}</span>
					</a>
				{:else if activeHunt}
					<a
						href={resolve('/treasure-hunt/[treasureHunt]', {
							treasureHunt: activeHunt.id
						})}
						class="btn btn-ghost btn-menu"
						aria-current={isTreasureHuntOverview &&
						page.params.treasureHunt?.toLowerCase() === activeHunt.id
							? 'page'
							: undefined}
					>
						<i class="fa-solid fa-arrow-right" aria-hidden="true"></i>
						<span>{translator.translate('nav.continue')}</span>
					</a>
				{:else}
					<a
						href={resolve('treasure-hunts')}
						class="btn btn-ghost btn-menu"
					>
						<i class="fa-solid fa-play" aria-hidden="true"></i>
						<span>{translator.translate('nav.start')}</span>
					</a>
				{/if}
			</li>
			<li>
				<a
					href={resolve('treasure-hunts')}
					class="btn btn-ghost btn-menu"
					title={translator.translate('nav.browse')}
					aria-current={isBrowse ? 'page' : undefined}
				>
					<i class="fa-regular fa-compass"></i>
					<span>{translator.translate('nav.browse')}</span>
				</a>
			</li>
		</ul>
	</nav>
</header>

<main class="flex w-full max-w-2xl grow flex-col gap-4 p-4">
	{#if treasureHunt.storageWarning}
		<p class="text-error" role="status">
			{translator.translate(
				treasureHunt.storageWarning === 'invalid'
					? 'steps.progressInvalid'
					: 'steps.progressUnavailable'
			)}
		</p>
	{/if}

	<section id="content" class="flex w-full grow flex-col justify-start gap-4 py-2">
		{@render children()}
	</section>

	<footer class="text-subtle flex w-full justify-center text-xs">
		<span class="grow text-center">
			{translator.translate('footer.copyright', { year: new Date().getFullYear() })}
		</span>
	</footer>
</main>

<style>
	:global(body) {
		min-height: 100dvh;
		display: flex;
		flex-direction: column;
		align-items: center;
	}

	header {
		position: sticky;
		top: 0;
		z-index: 10;
		width: 100%;
		background-color: var(--app-color-page);

		border-top: none;
		border-bottom: 1px solid var(--app-color-border-strong);
	}

	header nav ul {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
	}

	:global(header .btn-menu) {
		gap: 0.25rem;
		flex-direction: column;
		width: 100%;
		height: 100%;
		padding-block: 0.625rem;
		padding-inline: 0.5rem;
		line-height: 1;
		border-radius: 0;
	}

	:global(header .btn-menu i) {
		font-size: 1.25rem;
		line-height: 1;
	}

	:global(header .btn-menu span) {
		font-size: 0.75rem;
		line-height: 1;
	}

	:global(header .btn-menu[aria-current='page']) {
		color: var(--app-color-accent);
	}

	@media (width < 40rem) {
		:global(body) {
			flex-direction: column-reverse;
		}

		header {
			position: sticky;
			padding: 0 0 env(safe-area-inset-bottom);
			bottom: 0;

			border-bottom: none;
			border-top: 1px solid var(--app-color-border-strong);
		}

		header #title {
			display: none;
		}

		header nav ul {
			width: 100%;
			display: grid;
			grid-template-columns: repeat(3, minmax(0, 1fr));
		}
	}
</style>
