<script lang="ts">
	import type { Snippet } from 'svelte';

	let {
		variant = 'modal',
		labelledBy,
		lightDismiss = true,
		children
	}: {
		variant?: 'modal' | 'drawer';
		labelledBy: string;
		lightDismiss?: boolean;
		children: Snippet;
	} = $props();

	let dialogElement = $state<HTMLDialogElement>();
	let pressedOutside = false;

	function isOutside(event: PointerEvent, dialog: HTMLDialogElement) {
		const rect = dialog.getBoundingClientRect();
		return (
			event.clientX < rect.left ||
			event.clientX > rect.right ||
			event.clientY < rect.top ||
			event.clientY > rect.bottom
		);
	}

	function handlePointerDown(event: PointerEvent) {
		if (!lightDismiss || !dialogElement || 'closedBy' in HTMLDialogElement.prototype) return;
		pressedOutside = isOutside(event, dialogElement);
	}

	function handlePointerUp(event: PointerEvent) {
		if (!lightDismiss || !dialogElement || 'closedBy' in HTMLDialogElement.prototype) return;
		if (pressedOutside && isOutside(event, dialogElement)) {
			dialogElement.close();
		}
		pressedOutside = false;
	}

	export function open() {
		dialogElement?.showModal();
	}

	export function close() {
		if (dialogElement?.open) dialogElement.close();
	}
</script>

<dialog
	bind:this={dialogElement}
	class={['app-dialog', variant === 'drawer' ? 'app-dialog-drawer' : 'app-dialog-modal']}
	aria-labelledby={labelledBy}
	closedby={lightDismiss ? 'any' : 'closerequest'}
	onpointerdown={handlePointerDown}
	onpointerup={handlePointerUp}
>
	{@render children()}
</dialog>

<style>
	.app-dialog {
		box-sizing: border-box;
		overflow: hidden;
		border: 1px solid var(--app-color-border);
		background: var(--app-color-panel);
		color: var(--app-color-text);
	}

	.app-dialog[open] {
		display: flex;
		flex-direction: column;
		gap: 1rem;
	}

	.app-dialog::backdrop {
		background: var(--app-color-backdrop);
	}

	.app-dialog-modal {
		inline-size: min(24rem, calc(100vw - 2rem));
		margin: auto;
		padding: 1.25rem;
		border-radius: var(--app-radius-lg);
	}

	.app-dialog-drawer {
		position: fixed;
		inset: 0 auto 0 0;
		inline-size: min(26rem, 100vw);
		block-size: 100dvh;
		max-block-size: 100dvh;
		margin: 0;
		padding: 1.25rem;
		border: 0;
		border-inline-end: 1px solid var(--app-color-border);
		opacity: 0;
		transform: translateX(-100%);
		transition:
			opacity var(--app-duration-normal) ease,
			transform var(--app-duration-normal) ease,
			overlay var(--app-duration-normal) allow-discrete,
			display var(--app-duration-normal) allow-discrete;
	}

	.app-dialog-drawer[open] {
		opacity: 1;
		transform: translateX(0);
	}

	.app-dialog-drawer::backdrop {
		opacity: 0;
		transition: opacity var(--app-duration-normal) ease;
	}

	.app-dialog-drawer[open]::backdrop {
		opacity: 1;
	}

	@starting-style {
		.app-dialog-drawer[open] {
			opacity: 0;
			transform: translateX(-100%);
		}

		.app-dialog-drawer[open]::backdrop {
			opacity: 0;
		}
	}

	@media (max-width: 40rem) {
		.app-dialog-drawer {
			inset: auto 0 0 0;
			inline-size: 100%;
			max-inline-size: none;
			block-size: auto;
			max-block-size: min(75dvh, calc(100% - 1rem));
			padding-block: 1.25rem max(1rem, env(safe-area-inset-bottom));
			padding-inline: 1rem;
			border: 0;
			border-block-start: 1px solid var(--app-color-border);
			border-radius: var(--app-radius-xl) var(--app-radius-xl) 0 0;
			transform: translateY(100%);
		}

		.app-dialog-drawer[open] {
			transform: translateY(0);
		}

		@starting-style {
			.app-dialog-drawer[open] {
				transform: translateY(100%);
			}
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.app-dialog-drawer,
		.app-dialog-drawer::backdrop {
			transition: none;
		}
	}
</style>
