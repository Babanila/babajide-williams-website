<script lang="ts">
	import manifest from '$lib/images/optimized-manifest.json';

	export let src: string;
	export let name: string;
	export let alt: string = '';
	export let sizes: string = '(max-width: 768px) 100vw, 50vw';
	export let loading: 'eager' | 'lazy' = 'lazy';
	export let imgClass: string = '';
	export let formats: ('avif' | 'webp')[] = ['avif', 'webp'];

	const base = '/images/optimized';
	const availableWidths: number[] = (manifest as Record<string, number[]>)[name] ?? [
		400, 800, 1200
	];

	const sourceSets = formats.map((format) => ({
		format,
		srcset: availableWidths.map((w) => `${base}/${name}-${w}w.${format} ${w}w`).join(', ')
	}));
</script>

<picture>
	{#each sourceSets as { format, srcset }}
		<source {srcset} type={`image/${format}`} {sizes} />
	{/each}
	<img {src} {alt} class={imgClass} {sizes} {loading} decoding="async" />
</picture>

<style>
	img {
		display: block;
		max-width: 100%;
		height: auto;
	}
</style>
