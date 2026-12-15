<script lang="ts">
	import About from '$lib/components/About.svelte';
	import ContactForm from '$lib/components/ContactForm.svelte';
	import Experience from '$lib/components/Experience.svelte';
	import Hero from '$lib/components/Hero.svelte';
	import Skills from '$lib/components/Skills.svelte';
	import Work from '$lib/components/Work.svelte';
	import type { Project } from '../data';

	let selectedProject: Project | null = null;
	let Modal: any = null;

	async function loadModal() {
		if (!Modal) {
			const mod = await import('$lib/components/Modal.svelte');
			Modal = mod.default;
		}
	}

	function openModal(project: Project) {
		loadModal();
		selectedProject = project;
	}

	function closeModal() {
		selectedProject = null;
	}
</script>

<svelte:head>
	<title>Babajide</title>
	<meta name="description" content="Babajide Website" />
</svelte:head>

<Hero />
<Work on:open={(event) => openModal(event.detail)} />
<About />
<Experience />
<Skills />
<ContactForm />
{#if Modal && selectedProject}
	<Modal project={selectedProject} on:close={closeModal} />
{/if}

<style>
</style>
