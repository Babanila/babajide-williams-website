<script lang="ts">
	import { createEventDispatcher, onDestroy } from 'svelte';
	import { browser } from '$app/environment';
	import Close from '$lib/components/icons/Close.svelte';
	import type { Project } from '../../data';
	import Button from './Button.svelte';

	export let project: Project | null = null;
	export let onClose: (() => void) | undefined = undefined;

	const dispatch = createEventDispatcher<{ close: void }>();

	function handleClose() {
		onClose?.();
		dispatch('close');
	}

	function handleKeydown(event: KeyboardEvent) {
		if (project && event.key === 'Escape') {
			handleClose();
		}
	}

	$: if (browser) {
		document.body.style.overflow = project ? 'hidden' : '';
	}

	onDestroy(() => {
		if (browser) {
			document.body.style.overflow = '';
		}
	});
</script>

<svelte:window on:keydown={handleKeydown} />

{#if project}
	<div
		class="modal-backdrop-container"
		role="dialog"
		aria-modal="true"
		aria-labelledby="modal-title"
	>
		<button type="button" aria-label="Close overlay" class="modal-overlay" on:click={handleClose}
		></button>

		<article class="modal-card">
			<img src={project.image} alt="" class="modal-hero-image" />

			<button type="button" on:click={handleClose} aria-label="Close" class="modal-close-btn">
				<Close />
			</button>

			<div class="modal-body">
				<div class="modal-title-row">
					<h3 id="modal-title" class="modal-title">{project.title}</h3>
					<span class="modal-year">{project.year}</span>
				</div>

				<p class="modal-role">{project.role}</p>
				<p class="modal-description">{project.description}</p>
				<p class="modal-impact">{project.impact}</p>

				<div class="modal-tags">
					{#each project.tags as tag (tag)}
						<span class="modal-tag">{tag}</span>
					{/each}
				</div>
			</div>
		</article>
	</div>
{/if}

<style>
	.modal-backdrop-container {
		position: fixed;
		inset: 0;
		z-index: 60;
		display: flex;
		align-items: flex-end;
		justify-content: center;
	}

	.modal-overlay {
		position: absolute;
		inset: 0;
		border: none;
		padding: 0;
		background-color: rgba(10, 10, 10, 0.4);
		-webkit-backdrop-filter: blur(4px);
		backdrop-filter: blur(4px);
		cursor: pointer;
		animation: fadeIn 200ms cubic-bezier(0.4, 0, 0.2, 1) forwards;
	}

	.modal-card {
		position: relative;
		z-index: 10;
		max-height: 92vh;
		width: 100%;
		max-width: 48rem;
		overflow-y: auto;
		border-radius: 1.5rem 1.5rem 0 0;
		background-color: var(--color-paper, #fafaf9);
		box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
	}

	.modal-hero-image {
		display: block;
		width: 100%;
		aspect-ratio: 16 / 9;
		object-fit: cover;
	}

	.modal-close-btn {
		position: absolute;
		top: 1rem;
		right: 1rem;
		display: flex;
		height: 2.5rem;
		width: 2.5rem;
		align-items: center;
		justify-content: center;
		border: none;
		border-radius: 9999px;
		background-color: rgba(255, 255, 255, 0.9);
		color: var(--color-ink, #141413);
		box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
		cursor: pointer;
		transition:
			background-color 150ms ease,
			transform 150ms ease;
	}

	.modal-close-btn:hover {
		background-color: #ffffff;
		transform: scale(1.05);
	}

	.modal-body {
		padding: 2rem 1.5rem;
	}

	.modal-title-row {
		display: flex;
		align-items: baseline;
		gap: 0.75rem;
	}

	.modal-title {
		margin: 0;
		font-family: var(--font-display, inherit);
		font-size: 1.875rem;
		font-weight: 600;
		letter-spacing: -0.025em;
		color: var(--color-ink, #141413);
	}

	.modal-year {
		font-size: 0.875rem;
		color: #a3a3a3;
	}

	.modal-role {
		margin: 0.25rem 0 0;
		font-size: 0.875rem;
		font-weight: 500;
		color: var(--color-accent, #2f6bff);
	}

	.modal-description {
		margin: 1.25rem 0 0;
		font-size: 15px;
		line-height: 1.625;
		color: #525252;
	}

	.modal-impact {
		margin: 1rem 0 0;
		font-size: 0.875rem;
		font-weight: 500;
		color: #262626;
	}

	.modal-tags {
		margin-top: 1.5rem;
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
	}

	.modal-tag {
		border-radius: 9999px;
		background-color: rgba(229, 229, 229, 0.7);
		padding: 0.25rem 0.75rem;
		font-size: 0.75rem;
		font-weight: 500;
		color: #525252;
	}

	@media (min-width: 768px) {
		.modal-backdrop-container {
			align-items: center;
			padding: 1.5rem;
		}

		.modal-card {
			border-radius: 1.5rem;
		}

		.modal-body {
			padding: 2.5rem;
		}
	}

	@keyframes fadeIn {
		from {
			opacity: 0;
		}
		to {
			opacity: 1;
		}
	}
</style>
