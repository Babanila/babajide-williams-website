<script lang="ts">
	import { experience, profile } from '../../data';
</script>

<section id="experience" class="experience-section">
	<div class="experience-container">
		<p class="eyebrow">{profile.experienceTitle}</p>
		<h2 class="heading">{profile.experienceHeading}</h2>

		<ol class="experience-list">
			{#each experience as role (role.company)}
				<li class="role-row">
					<div class="role-meta">
						<p class="company-name">{role.company}</p>
						<p class="role-title">{role.title}</p>
						<p class="role-period">
							{role.period} &middot; {role.location}
						</p>
					</div>

					<ul class="points-list">
						{#each role.points as point (point)}
							<li class="point-item">{point}</li>
						{/each}
					</ul>
				</li>
			{/each}
		</ol>
	</div>
</section>

<style>
	.experience-section {
		box-sizing: border-box;
		padding: 4rem 1.5rem;
	}

	.experience-container {
		max-width: 1080px;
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

	.heading {
		margin: 0.75rem 0 0;
		font-family: var(--font-display, inherit);
		font-size: 1.875rem;
		font-weight: 600;
		letter-spacing: -0.025em;
		color: var(--color-ink, #141413);
	}

	.experience-list {
		margin: 3rem 0 0;
		padding: 0;
		list-style: none;
		border-top: 1px solid var(--color-line, #e5e5e5);
		border-bottom: 1px solid var(--color-line, #e5e5e5);
	}

	.role-row {
		display: grid;
		gap: 1rem;
		padding: 2.5rem 0;
	}

	.role-row + .role-row {
		border-top: 1px solid var(--color-line, #e5e5e5);
	}

	.company-name {
		margin: 0;
		font-family: var(--font-display, inherit);
		font-size: 1.25rem;
		font-weight: 600;
		letter-spacing: -0.025em;
		color: var(--color-ink, #141413);
	}

	.role-title {
		margin: 0.25rem 0 0;
		font-size: 0.875rem;
		color: var(--color-accent, #1d4ed8);
	}

	.role-period {
		margin: 0.5rem 0 0;
		font-size: 0.875rem;
		color: #a3a3a3;
	}

	.points-list {
		margin: 0;
		padding: 0;
		list-style: none;
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
	}

	.point-item {
		font-size: 15px;
		line-height: 1.625;
		color: #525252;
	}

	@media (min-width: 768px) {
		.heading {
			font-size: 2.25rem;
			line-height: 2.5rem;
		}

		.experience-section {
			padding: 6rem 3rem;
		}

		.role-row {
			grid-template-columns: repeat(12, minmax(0, 1fr));
			gap: 2rem;
		}

		.role-meta {
			grid-column: span 4 / span 4;
		}

		.points-list {
			grid-column: span 8 / span 8;
		}
	}

	@media (min-width: 1024px) {
		.experience-section {
			padding-left: 5rem;
			padding-right: 5rem;
		}
	}
</style>
