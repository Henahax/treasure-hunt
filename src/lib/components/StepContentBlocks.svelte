<script lang="ts">
	import { marked } from 'marked';
	import sanitizeHtml from 'sanitize-html';
	import StepContentVideo from '#lib/components/StepContentVideo.svelte';
	import type { TreasureHuntContent } from '#lib/state/treasure-hunt.svelte.js';
	import { translator } from '#lib/translator/index.svelte.js';

	let { content, title }: { content: TreasureHuntContent[]; title: string } = $props();

	/* eslint-disable svelte/no-at-html-tags -- Markdown is sanitized before rendering. */
</script>

<div class="flex flex-col gap-4">
	{#each content as block (block)}
		{#if block.type === 'text' && block.text}
			<div class="prose max-w-none">
				{@html sanitizeHtml(marked.parse(block.text, { async: false }))}
			</div>
		{:else if block.type === 'link' && block.url}
			<a
				href={block.url}
				target="_blank"
				rel="external noopener noreferrer"
				class="btn btn-neutral w-fit max-w-full self-start"
			>
				<i class="fa-solid fa-arrow-up-right-from-square"></i>
				<span>
					{#if block.text}
						{block.text}
					{:else}
						{translator.translate('actions.openLink')}
					{/if}
				</span>
			</a>
		{:else if block.type === 'image' && block.url}
			<img src={block.url} alt={title} class="h-auto max-h-112 w-full rounded-md object-cover" />
		{:else if block.type === 'video' && block.url}
			<StepContentVideo url={block.url} {title} />
		{/if}
	{/each}
</div>
