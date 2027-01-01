<script lang="ts">
	import { tick } from 'svelte';
	import { translator } from '#lib/translator/index.svelte.js';
	import QRScanner from '#lib/components/QRScanner.svelte';

	let {
		value = $bindable(''),
		id,
		inputLabel,
		placeholder,
		submitLabel,
		required = false
	}: {
		value?: string;
		id?: string;
		inputLabel?: string;
		placeholder?: string;
		submitLabel?: string;
		required?: boolean;
	} = $props();

	let inputElement = $state<HTMLInputElement>();
	let isScanning = $state(false);
	const resolvedLabel = $derived(inputLabel ?? translator.translate('form.codeLabel'));
	const resolvedPlaceholder = $derived(placeholder ?? translator.translate('form.codePlaceholder'));
	const resolvedSubmitLabel = $derived(submitLabel ?? translator.translate('form.submit'));

	async function handleScanResult(scannedCode: string) {
		value = scannedCode;
		isScanning = false;
		await tick();
		inputElement?.form?.requestSubmit();
	}
</script>

<div class="flex w-full gap-2">
	<button
		type="button"
		class="btn btn-neutral min-h-12 shrink-0 max-sm:size-12 max-sm:p-0"
		aria-label={translator.translate('form.scanQr')}
		title={translator.translate('form.scanQr')}
		onclick={() => (isScanning = true)}
	>
		<i class="fa-solid fa-qrcode" aria-hidden="true"></i>
		<span class="max-sm:hidden">{translator.translate('form.scan')}</span>
	</button>

	<input
		bind:this={inputElement}
		bind:value
		{id}
		type="text"
		autocorrect="off"
		autocapitalize="none"
		spellcheck={false}
		aria-label={id ? undefined : resolvedLabel}
		placeholder={resolvedPlaceholder}
		{required}
		class="min-h-12 min-w-0 flex-1"
	/>

	<button
		type="submit"
		class="btn btn-primary min-h-12 shrink-0 max-sm:size-12 max-sm:p-0"
		aria-label={resolvedSubmitLabel}
		title={resolvedSubmitLabel}
	>
		<span class="max-sm:hidden">{resolvedSubmitLabel}</span>
		<i class="fa-solid fa-arrow-right" aria-hidden="true"></i>
	</button>
</div>

{#if isScanning}
	<QRScanner onresult={handleScanResult} onclose={() => (isScanning = false)} />
{/if}
