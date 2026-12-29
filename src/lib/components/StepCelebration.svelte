<script lang="ts">
	import { onMount } from 'svelte';
	import { translator } from '#lib/translator/index.svelte.js';

	let {
		icon = 'fa-check',
		label,
		onDone
	}: {
		icon?: string;
		label?: string;
		onDone: () => void;
	} = $props();

	let finished = false;

	function finish() {
		if (finished) return;
		finished = true;
		onDone();
	}

	onMount(() => {
		navigator.vibrate?.([30, 50, 30]);
		const timer = window.setTimeout(finish, 1200);
		return () => window.clearTimeout(timer);
	});
</script>

<button
	type="button"
	class="celebration-overlay"
	aria-label={translator.translate('steps.next')}
	onclick={finish}
>
	<div class="celebration-badge">
		<i class={['fa-solid', icon]} aria-hidden="true"></i>
	</div>
	<p class="celebration-label">
		{label ?? translator.translate('messages.stepSolved')}
	</p>
</button>

<style>
	.celebration-overlay {
		position: fixed;
		inset: 0;
		z-index: 50;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		gap: 1rem;
		border: 0;
		background: var(--app-color-backdrop);
		color: var(--app-color-text);
		cursor: pointer;
	}

	.celebration-badge {
		display: grid;
		inline-size: 5rem;
		block-size: 5rem;
		place-items: center;
		border-radius: var(--app-radius-pill);
		border: 2px solid var(--app-color-accent);
		background: var(--app-color-panel);
		color: var(--app-color-accent);
		font-size: 2rem;
		animation: pop-in 450ms ease-out both;
	}

	.celebration-label {
		font-family: var(--app-font-display);
		font-size: 1.5rem;
		font-weight: 700;
		color: var(--app-color-text);
		animation: fade-up 450ms ease-out both;
	}

	@keyframes pop-in {
		0% {
			opacity: 0;
			transform: scale(0.6);
		}
		70% {
			opacity: 1;
			transform: scale(1.08);
		}
		100% {
			opacity: 1;
			transform: scale(1);
		}
	}

	@keyframes fade-up {
		from {
			opacity: 0;
			transform: translateY(0.5rem);
		}
		to {
			opacity: 1;
			transform: translateY(0);
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.celebration-badge,
		.celebration-label {
			animation: none;
		}
	}
</style>
