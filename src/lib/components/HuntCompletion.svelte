<script lang="ts">
	import { resolve } from '$app/paths';
	import ProgressBar from '#lib/components/ProgressBar.svelte';
	import { translator } from '#lib/translator/index.svelte.js';
	import type { TreasureHunt } from '#lib/state/treasure-hunt.svelte.js';

	let { hunt }: { hunt: TreasureHunt } = $props();
	let dismissed = $state(false);

	const confetti = Array.from({ length: 28 }, (_, id) => {
		const angle = (id / 28) * Math.PI * 2;

		return {
			id,
			left: 3 + (id / 27) * 94,
			distance: 52 + (id % 4) * 12,
			drift: Math.round(Math.sin(angle) * 48),
			rotation: 120 + ((id * 47) % 320),
			delay: (id % 9) * 75
		};
	});

	function showCompletionDialog(dialog: HTMLDialogElement) {
		dialog.showModal();
		return () => {
			if (dialog.open) dialog.close();
		};
	}

	function dismissCompletion() {
		dismissed = true;
	}

	function focusCompletionHeading(heading: HTMLHeadingElement) {
		heading.focus();
	}
</script>

<dialog
	{@attach showCompletionDialog}
	class="completion-dialog"
	aria-labelledby="hunt-completion-title"
	aria-describedby="hunt-completion-description"
	onclose={dismissCompletion}
>
	<div class="completion-stage">
		<div class="completion-confetti" aria-hidden="true">
			{#each confetti as piece (piece.id)}
				<span
					class="confetti-piece"
					style:--confetti-left={`${piece.left}%`}
					style:--confetti-distance={`${piece.distance}vh`}
					style:--confetti-drift={`${piece.drift}px`}
					style:--confetti-rotation={`${piece.rotation}deg`}
					style:--confetti-delay={`${piece.delay}ms`}
				></span>
			{/each}
		</div>
		<div class="completion-glow" aria-hidden="true"></div>
		<div class="completion-content">
			<div class="completion-medallion" aria-hidden="true">
				<i class="fa-solid fa-trophy"></i>
			</div>
			<h2 id="hunt-completion-title">{translator.translate('messages.huntCompleted')}</h2>
			<p id="hunt-completion-description">
				{translator.translate('messages.huntCompletedDescription')}
			</p>
			<form method="dialog">
				<button class="btn btn-primary completion-dismiss">
					{translator.translate('messages.completionDone')}
				</button>
			</form>
		</div>
	</div>
</dialog>

{#if dismissed}
	<section class="completion-result" aria-labelledby="completion-result-title">
		<div class="result-medallion" aria-hidden="true">
			<i class="fa-solid fa-trophy"></i>
		</div>
		<p class="result-hunt-name">{hunt.name}</p>
		<h1 {@attach focusCompletionHeading} id="completion-result-title" tabindex="-1">
			{translator.translate('messages.huntCompleted')}
		</h1>
		<p class="result-description">
			{translator.translate('messages.huntCompletedDescription')}
		</p>
		<div class="result-progress">
			<div class="flex items-center justify-between gap-3 text-sm">
				<span>{translator.translate('messages.progress')}</span>
				<strong>100%</strong>
			</div>
			<ProgressBar
				value={hunt.steps.length}
				max={hunt.steps.length}
				label={translator.translate('messages.completionProgressLabel')}
			/>
		</div>
		<a
			href={resolve('/treasure-hunt/[treasureHunt]', { treasureHunt: hunt.id })}
			class="btn btn-primary min-h-12 gap-2 px-5 text-base"
		>
			<i class="fa-solid fa-arrow-left" aria-hidden="true"></i>
			{translator.translate('hunt.completionBack')}
		</a>
	</section>
{/if}

<style>
	.completion-dialog {
		position: fixed;
		inset: 0;
		width: 100%;
		max-width: none;
		height: 100%;
		max-height: none;
		margin: 0;
		padding: 0;
		overflow: hidden;
		border: 0;
		background: transparent;
		color: var(--app-color-text);
	}

	.completion-dialog::backdrop {
		background: var(--app-color-backdrop);
		backdrop-filter: blur(0.5rem);
		animation: backdrop-in 450ms ease-out both;
	}

	.completion-stage {
		position: relative;
		isolation: isolate;
		display: grid;
		min-height: 100%;
		place-items: center;
		overflow: hidden;
		padding: 2rem 1.25rem;
		text-align: center;
	}

	.completion-glow {
		position: absolute;
		z-index: -1;
		top: 50%;
		left: 50%;
		width: min(90vw, 42rem);
		aspect-ratio: 1;
		border-radius: 50%;
		background: radial-gradient(circle, var(--app-color-accent), transparent 68%);
		opacity: 0.18;
		transform: translate(-50%, -50%);
	}

	.completion-content {
		position: relative;
		display: flex;
		max-width: 34rem;
		flex-direction: column;
		align-items: center;
		gap: 1rem;
		animation: victory-in 750ms cubic-bezier(0.2, 0.8, 0.2, 1) both;
	}

	.completion-medallion {
		display: grid;
		width: clamp(7rem, 28vw, 10rem);
		aspect-ratio: 1;
		place-items: center;
		border: 2px solid var(--app-color-accent);
		border-radius: 50%;
		background: var(--app-color-panel);
		box-shadow:
			0 0 0 0.75rem var(--app-color-accent-soft),
			0 0 3rem var(--app-color-accent-border);
		color: var(--app-color-accent);
		font-size: clamp(3rem, 12vw, 4.5rem);
		animation: trophy-settle 900ms 100ms cubic-bezier(0.2, 0.8, 0.2, 1) both;
	}

	.completion-content h2 {
		font-family: var(--app-font-display);
		font-size: clamp(2rem, 8vw, 3.25rem);
		font-weight: 700;
		line-height: 1.08;
		text-wrap: balance;
	}

	.completion-content p {
		max-width: 26rem;
		color: var(--app-color-text-muted);
		font-size: clamp(1rem, 4vw, 1.25rem);
		text-wrap: pretty;
	}

	.completion-dismiss {
		min-height: 3rem;
		min-width: 9rem;
		margin-top: 0.75rem;
	}

	.completion-result {
		display: flex;
		min-height: 65dvh;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		gap: 0.75rem;
		padding: 1.5rem 1rem;
		text-align: center;
		animation: result-enter 450ms ease-out both;
	}

	.result-medallion {
		display: grid;
		width: 4.5rem;
		aspect-ratio: 1;
		place-items: center;
		margin-bottom: 0.5rem;
		border: 1px solid var(--app-color-accent);
		border-radius: 50%;
		background: var(--app-color-accent-soft);
		color: var(--app-color-accent);
		font-size: 1.75rem;
	}

	.result-hunt-name {
		color: var(--app-color-text-muted);
		font-size: 0.875rem;
	}

	.completion-result h1 {
		font-family: var(--app-font-display);
		font-size: clamp(1.75rem, 7vw, 2.5rem);
		font-weight: 700;
		line-height: 1.1;
		text-wrap: balance;
	}

	.result-description {
		max-width: 24rem;
		color: var(--app-color-text-muted);
		text-wrap: pretty;
	}

	.result-progress {
		display: flex;
		width: min(100%, 22rem);
		flex-direction: column;
		gap: 0.625rem;
		margin-block: 0.75rem;
		text-align: start;
	}

	.completion-confetti {
		position: absolute;
		inset: 0;
		overflow: hidden;
		pointer-events: none;
	}

	.confetti-piece {
		position: absolute;
		top: -1rem;
		left: var(--confetti-left);
		width: 0.5rem;
		height: 0.9rem;
		border-radius: 0.125rem;
		background: var(--app-color-accent);
		opacity: 0;
		animation: confetti-fall 3.2s cubic-bezier(0.25, 0.45, 0.45, 0.95) var(--confetti-delay) both;
	}

	.confetti-piece:nth-child(3n) {
		background: var(--app-color-text);
	}

	.confetti-piece:nth-child(3n + 1) {
		border-radius: 50%;
	}

	@keyframes backdrop-in {
		from {
			opacity: 0;
		}
		to {
			opacity: 1;
		}
	}

	@keyframes result-enter {
		from {
			opacity: 0;
			transform: translateY(0.5rem);
		}
		to {
			opacity: 1;
			transform: translateY(0);
		}
	}

	@keyframes victory-in {
		from {
			opacity: 0;
			transform: translateY(1.25rem) scale(0.94);
		}
		to {
			opacity: 1;
			transform: translateY(0) scale(1);
		}
	}

	@keyframes trophy-settle {
		0% {
			opacity: 0;
			transform: scale(0.5) rotate(-18deg);
		}
		70% {
			opacity: 1;
			transform: scale(1.12) rotate(6deg);
		}
		100% {
			opacity: 1;
			transform: scale(1) rotate(0);
		}
	}

	@keyframes confetti-fall {
		0% {
			opacity: 0;
			transform: translate3d(0, 0, 0) rotate(0) scale(0.7);
		}
		12% {
			opacity: 1;
		}
		100% {
			opacity: 0;
			transform: translate3d(var(--confetti-drift), var(--confetti-distance), 0)
				rotate(var(--confetti-rotation)) scale(1);
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.completion-dialog::backdrop,
		.completion-content,
		.completion-medallion,
		.completion-result,
		.confetti-piece {
			animation: none;
		}

		.confetti-piece {
			display: none;
		}
	}
</style>
