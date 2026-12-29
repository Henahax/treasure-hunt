<script lang="ts">
	let {
		value,
		max,
		label
	}: {
		value: number;
		max: number;
		label: string;
	} = $props();
</script>

<progress class="app-progress" {value} {max} aria-label={label}>
	{value} / {max}
</progress>

<style>
	.app-progress {
		display: block;
		inline-size: 100%;
		block-size: 0.375rem;
		border: 0;
		border-radius: var(--app-radius-pill);
		overflow: hidden;
		background-color: var(--app-color-panel);
		accent-color: var(--app-color-accent);
	}

	.app-progress::-webkit-progress-bar {
		background-color: var(--app-color-panel);
		border-radius: var(--app-radius-pill);
	}

	.app-progress::-webkit-progress-value {
		background-color: var(--app-color-accent);
		border-radius: var(--app-radius-pill);
		transition: inline-size var(--app-duration-slow) ease;
	}

	.app-progress::-moz-progress-bar {
		background-color: var(--app-color-accent);
		border-radius: var(--app-radius-pill);
	}

	@media (prefers-reduced-motion: reduce) {
		.app-progress::-webkit-progress-value {
			transition: none;
		}
	}
</style>
