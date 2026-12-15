<script lang="ts">
	import { createEventDispatcher } from 'svelte';
	import ArrowUpRight from '$lib/components/icons/ArrowUpRight.svelte';
	import Button from './Button.svelte';
	import Img from './Img.svelte';
	import { profile, projects, type Project } from '../../data';

	export let onOpen: ((project: Project) => void) | undefined = undefined;

	const dispatch = createEventDispatcher<{ open: Project }>();

	const imageNames: Record<string, string> = {
		healthhero: 'project-healthhero',
		northio: 'project-northio',
		amucad: 'project-amucad',
		'long-covid': 'project-longcovid',
		'fern-arzt-rule-engine': 'project-rule-engine',
		'design-system': 'project-design-system',
		'ecommerce-platforms': 'project-ecommerce'
	};

	function handleOpen(project: Project) {
		onOpen?.(project);
		dispatch('open', project);
	}
</script>

<section id="work" class="work-section">
	<div class="work-container">
		<div class="work-header">
			<div>
				<p class="eyebrow">{profile.selectedWorkTitle}</p>
				<h2 class="heading">{profile.selectedWorkHeading}</h2>
			</div>
			<p class="header-description">{profile.selectedWorkDescription}</p>
		</div>

		<div class="projects-list">
			{#each projects as project, index (project.id)}
				<article class="project-card" class:reversed={index % 2 === 1}>
					<button
						type="button"
						class="preview-button"
						aria-label="View case study for {project.title}"
						on:click={() => handleOpen(project)}
					>
						<Img
							src={project.image}
							name={imageNames[project.id]}
							alt="{project.title} product"
							imgClass="preview-image"
							sizes="(max-width: 768px) 100vw, 50vw"
							loading={index === 0 ? 'eager' : 'lazy'}
						/>
						<span class="preview-badge" aria-hidden="true">
							<ArrowUpRight size={18} />
						</span>
					</button>

					<div class="project-details">
						<div class="title-row">
							<h3 class="project-title">{project.title}</h3>
							<span class="project-year">{project.year}</span>
						</div>

						<p class="project-role">{project.role}</p>
						<p class="project-summary">{project.summary}</p>
						<p class="project-impact">{project.impact}</p>

						<div class="tag-list">
							{#each project.tags as tag (tag)}
								<span class="tag">{tag}</span>
							{/each}
						</div>

						<div class="case-action">
							<Button
								type="button"
								class="ghost sm"
								icon={ArrowUpRight}
								iconPosition="right"
								on:click={() => handleOpen(project)}
							>
								View case
							</Button>
						</div>
					</div>
				</article>
			{/each}
		</div>
	</div>
</section>

<style>
	.work-section {
		box-sizing: border-box;
		padding: 4rem 1.5rem;
	}

	.work-container {
		max-width: 1280px;
		margin: 0 auto;
	}

	.work-header {
		margin-bottom: 3rem;
		display: flex;
		flex-direction: column;
		gap: 1rem;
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

	.header-description {
		margin: 0;
		max-width: 28rem;
		font-size: 0.875rem;
		line-height: 1.625;
		color: var(--color-muted, #625d51);
	}

	.projects-list {
		display: grid;
		gap: 2.5rem;
	}

	.project-card {
		display: grid;
		align-items: center;
		gap: 2rem;
	}

	.preview-button {
		position: relative;
		display: block;
		width: 100%;
		padding: 0;
		border: none;
		overflow: hidden;
		border-radius: 1rem;
		background-color: #f5f5f5;
		cursor: pointer;
		text-align: left;
	}

	:global(.preview-image) {
		display: block;
		width: 100%;
		aspect-ratio: 16 / 10;
		object-fit: cover;
		transition: transform 700ms cubic-bezier(0, 0, 0.2, 1);
	}

	.preview-button:hover :global(.preview-image) {
		transform: scale(1.035);
	}

	.preview-badge {
		pointer-events: none;
		position: absolute;
		top: 1rem;
		right: 1rem;
		display: flex;
		height: 2.5rem;
		width: 2.5rem;
		align-items: center;
		justify-content: center;
		border-radius: 9999px;
		background-color: rgba(255, 255, 255, 0.9);
		color: var(--color-ink, #141413);
		opacity: 0;
		box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
		transition: opacity 300ms ease;
	}

	.preview-button:hover .preview-badge {
		opacity: 1;
	}

	.title-row {
		display: flex;
		align-items: baseline;
		gap: 0.75rem;
	}

	.project-title {
		margin: 0;
		font-family: var(--font-display, inherit);
		font-size: 1.5rem;
		font-weight: 600;
		letter-spacing: -0.025em;
		color: var(--color-ink, #141413);
	}

	.project-year {
		font-size: 0.875rem;
		color: #a3a3a3;
	}

	.project-role {
		margin: 0.25rem 0 0;
		font-size: 0.875rem;
		font-weight: 500;
		color: var(--color-accent, #1d4ed8);
	}

	.project-summary {
		margin: 1rem 0 0;
		font-size: 15px;
		line-height: 1.625;
		color: #525252;
	}

	.project-impact {
		margin: 0.75rem 0 0;
		font-size: 0.875rem;
		color: #737373;
	}

	.tag-list {
		margin-top: 1.25rem;
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
	}

	.tag {
		border-radius: 9999px;
		background-color: rgba(229, 229, 229, 0.7);
		padding: 0.25rem 0.75rem;
		font-size: 0.75rem;
		font-weight: 500;
		color: #525252;
	}

	.case-action {
		margin-top: 1.5rem;
	}

	.case-action :global(button) {
		gap: 0.375rem;
	}

	.case-action :global(.btn-icon svg) {
		width: 15px;
		height: 15px;
	}

	@media (min-width: 768px) {
		.work-section {
			padding: 6rem 3rem;
		}

		.work-header {
			margin-bottom: 4rem;
			flex-direction: row;
			align-items: flex-end;
			justify-content: space-between;
		}

		.heading {
			font-size: 2.25rem;
			line-height: 2.5rem;
		}

		.header-description {
			font-size: 1rem;
		}

		.projects-list {
			gap: 3.5rem;
		}

		.project-title {
			font-size: 1.875rem;
			line-height: 2.25rem;
		}

		.project-summary {
			font-size: 1rem;
		}
	}

	@media (min-width: 1024px) {
		.work-section {
			padding-left: 5rem;
			padding-right: 5rem;
		}

		.project-card {
			grid-template-columns: repeat(12, minmax(0, 1fr));
			gap: 3rem;
		}

		.preview-button {
			grid-column: span 7 / span 7;
		}

		.project-details {
			grid-column: span 5 / span 5;
		}

		.project-card.reversed .preview-button {
			order: 2;
		}

		.project-card.reversed .project-details {
			order: 1;
		}
	}
</style>
