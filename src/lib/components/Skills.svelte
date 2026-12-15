<script lang="ts">
	import type { ProfileType } from '$lib/data/types';

	export let skillGroups: { title: string; items: string[] }[];
	export let profile: ProfileType;
</script>

<section id="skills" class="skills-section section">
	<div class="container">
		<p class="eyebrow">{profile.skillTitle}</p>
		<h2 class="heading">{profile.skillHeading}</h2>

		<div class="skills-grid">
			{#each skillGroups as group (group.title)}
				<div class="skill-card">
					<h3 class="card-title">{group.title}</h3>
					<ul class="skill-list">
						{#each group.items as item (item)}
							<li class="skill-item">{item}</li>
						{/each}
					</ul>
				</div>
			{/each}
		</div>
	</div>
</section>

<style>
	.skills-section {
		box-sizing: border-box;
	}

	.heading {
		max-width: 42rem;
	}

	.skills-grid {
		margin-top: 3rem;
		display: grid;
		gap: 2rem;
	}

	.skill-card {
		box-sizing: border-box;
		border-radius: 1rem;
		border: 1px solid var(--color-line, #e5e5e5);
		background-color: rgba(255, 255, 255, 0.5);
		padding: 1.5rem;
	}

	.card-title {
		margin: 0;
		font-family: var(--font-display, inherit);
		font-size: 1.125rem;
		font-weight: 600;
		letter-spacing: -0.025em;
		color: var(--color-ink, #141413);
	}

	.skill-list {
		margin: 1.25rem 0 0;
		padding: 0;
		list-style: none;
		display: flex;
		flex-direction: column;
		gap: 0.625rem;
	}

	.skill-item {
		font-size: 0.875rem;
		line-height: 1.25rem;
		color: #525252;
	}

	@media (min-width: 640px) {
		.skills-grid {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
	}

	@media (min-width: 768px) {
		.heading {
			font-size: 2.25rem;
			line-height: 2.5rem;
		}
	}

	@media (min-width: 1024px) {
		.skills-grid {
			grid-template-columns: repeat(4, minmax(0, 1fr));
		}
	}
</style>
