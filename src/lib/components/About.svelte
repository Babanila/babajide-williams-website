<script lang="ts">
	import profile_image from '$lib/images/profile-image.webp';
	import Img from './Img.svelte';
	import { about, profile, stats } from '../../data';
</script>

<section id="about" class="about-section">
	<div class="about-container">
		<p class="eyebrow">{about.title}</p>

		<div class="about-grid">
			<div class="bio-column">
				<h2 class="heading">{about.headline}</h2>
				<div class="bio-copy">
					{#each about.descriptions as desc}
						<p>{desc}</p>
					{/each}
				</div>
			</div>

			<div class="portrait-column">
				<div class="portrait-frame">
					<Img
						src={profile_image}
						name="profile-image"
						alt="{profile.name}, {profile.role}"
						imgClass="portrait-img"
						sizes="(max-width: 768px) 100vw, 25vw"
						loading="eager"
					/>
				</div>
				<p class="portrait-caption">
					{profile.name} &middot; {profile.location}
				</p>
			</div>
		</div>

		<dl class="stats-grid">
			{#each stats as stat (stat.label)}
				<div>
					<dt class="stat-label">{stat.label}</dt>
					<dd class="stat-value">{stat.value}</dd>
				</div>
			{/each}
		</dl>
	</div>
</section>

<style>
	.about-section {
		box-sizing: border-box;
		padding: 4rem 1.5rem;
	}

	.about-container {
		max-width: 1280px;
		margin: 0 auto;
	}

	.eyebrow {
		margin: 0;
		font-size: 0.75rem;
		font-weight: 500;
		text-transform: uppercase;
		letter-spacing: 0.18em;
		color: #a3a3a3;
	}

	.about-grid {
		margin-top: 1rem;
		display: grid;
		align-items: start;
		gap: 3rem;
	}

	.heading {
		margin: 0;
		font-family: var(--font-display, inherit);
		font-size: 1.875rem;
		font-weight: 600;
		letter-spacing: -0.025em;
		color: var(--color-ink, #141413);
	}

	.bio-copy {
		margin-top: 2rem;
		display: flex;
		flex-direction: column;
		gap: 1.25rem;
		font-size: 15px;
		line-height: 1.625;
		color: #525252;
	}

	.bio-copy p {
		margin: 0;
	}

	.portrait-frame {
		overflow: hidden;
		border-radius: 1rem;
		background-color: #f5f5f5;
	}

	:global(.portrait-img) {
		display: block;
		width: 100%;
		aspect-ratio: 4 / 5;
		object-fit: cover;
		object-position: top;
	}

	.portrait-caption {
		margin: 0.75rem 0 0;
		font-size: 0.875rem;
		color: #a3a3a3;
	}

	.stats-grid {
		margin: 4rem 0 0;
		padding-top: 2.5rem;
		border-top: 1px solid var(--color-line, #e5e5e5);
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 1.5rem;
	}

	.stat-label {
		font-size: 0.875rem;
		color: #737373;
	}

	.stat-value {
		margin: 0.5rem 0 0;
		font-family: var(--font-display, inherit);
		font-size: 1.875rem;
		font-weight: 600;
		letter-spacing: -0.025em;
		color: var(--color-ink, #141413);
	}

	@media (min-width: 768px) {
		.about-section {
			padding: 6rem 3rem;
		}

		.heading {
			font-size: 2.5rem;
			line-height: 1.15;
		}

		.bio-copy {
			font-size: 1rem;
		}

		.stats-grid {
			grid-template-columns: repeat(4, minmax(0, 1fr));
			gap: 2rem;
		}

		.stat-value {
			font-size: 2.25rem;
			line-height: 2.5rem;
		}
	}

	@media (min-width: 1024px) {
		.about-section {
			padding-left: 5rem;
			padding-right: 5rem;
		}

		.about-grid {
			grid-template-columns: repeat(12, minmax(0, 1fr));
			gap: 4rem;
		}

		.bio-column {
			grid-column: span 7 / span 7;
		}

		.portrait-column {
			grid-column: span 4 / span 4;
		}
	}
</style>
