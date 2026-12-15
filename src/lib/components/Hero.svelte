<script lang="ts">
	import type { ComponentType } from 'svelte';
	import ArrowUpRight from '$lib/components/icons/ArrowUpRight.svelte';
	import Email from '$lib/components/icons/Email.svelte';
	import Button from './Button.svelte';
	import Download from './icons/Download.svelte';
	import type { ProfileType, SocialType } from '$lib/data/types';

	export let cv: string;
	export let exploreInfo: SocialType[];
	export let profile: ProfileType;
	export let profleTags: { label: string; accent?: boolean }[];

	const iconMap: Record<string, ComponentType> = {
		ArrowUpRight,
		Download,
		Email
	};
</script>

<section id="hero" class="hero-section">
	<div class="hero-content">
		<slot name="left">
			<h1><span class="headline">{profile.headline}</span></h1>
			<p class="lead">{profile.intro}</p>
			<p class="lead">{profile.value}</p>

			<ul class="tags-list">
				{#each profleTags as tag (tag.label)}
					<li class="tag" class:accent={tag.accent}>
						{tag.label}
					</li>
				{/each}
			</ul>

			<div class="hero-btns">
				{#each exploreInfo as item (item.name)}
					{#if item.name === 'Download CV'}
						<Button
							href={cv}
							download="Babajide_Williams_CV.pdf"
							target="_blank"
							rel="noopener noreferrer"
							class="ghost md"
							icon={iconMap[item.icon]}
							iconPosition={item.iconPosition}
						>
							{item.name}
						</Button>
					{:else if item.name === 'Get in touch'}
						<Button
							href="#contact"
							class="ghost md"
							icon={iconMap[item.icon]}
							iconPosition={item.iconPosition}
						>
							{item.name}
						</Button>
					{:else}
						<Button
							href="#work"
							class="ghost md"
							icon={iconMap[item.icon]}
							iconPosition={item.iconPosition}
						>
							{item.name}
						</Button>
					{/if}
				{/each}
			</div>
		</slot>
	</div>
</section>

<style>
	.hero-section {
		max-width: 750px;
		padding: 20px;
		margin: 0 auto;
		margin-top: 60px;
		display: flex;
		justify-content: center;
	}

	.hero-content {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		justify-content: center;
		gap: 1.75rem;
		color: #2b2922;
	}

	.headline {
		margin: 0;
		font-size: clamp(2.125rem, 5.4vw, 3.5rem);
		font-weight: 700;
		line-height: 1.1;
		letter-spacing: -0.022em;
		color: var(--color-ink, #141413);
	}

	.lead {
		margin: 0;
		font-size: clamp(1.0625rem, 1.7vw, 1.4375rem);
		line-height: 1.5;
	}

	.tags-list {
		width: 100%;
		margin: 0.5rem 0 0;
		padding: 0;
		list-style: none;
		display: flex;
		flex-wrap: wrap;
		justify-content: center;
		align-items: center;
		gap: 0.75rem;
		pointer-events: none;
		cursor: default;
		user-select: none;
		-webkit-user-select: none;
		-webkit-touch-callout: none;
	}

	.tag {
		border-radius: 9999px;
		padding: 0.4375rem 1rem;
		font-size: 1.0625rem;
		background-color: #ebebeb;
	}

	.tag.accent {
		background-color: #dce8ff;
		color: #1d4ed8;
	}

	.hero-btns {
		gap: 2rem;
		width: 100%;
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: center;
		font-size: larger;
	}
</style>
