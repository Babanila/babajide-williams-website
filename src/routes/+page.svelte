<script lang="ts">
	import About from '$lib/components/About.svelte';
	import ContactForm from '$lib/components/ContactForm.svelte';
	import Experience from '$lib/components/Experience.svelte';
	import Hero from '$lib/components/Hero.svelte';
	import Skills from '$lib/components/Skills.svelte';
	import Work from '$lib/components/Work.svelte';
	import Footer from '$lib/components/Footer.svelte';
	import Header from '$lib/components/Header.svelte';
	import cv from '$lib/pdf/Babajide_Williams_CV.pdf';
	import { about, stats } from '$lib/data/about';
	import { contact } from '$lib/data/contact';
	import { experience } from '$lib/data/experience';
	import { profile, profleTags, socials, exploreInfo } from '$lib/data/profile';
	import { projects } from '$lib/data/projects';
	import { skillGroups } from '$lib/data/skills';
	import type { Project } from '$lib/data/types';
	import type Modal from '$lib/components/Modal.svelte';

	let selectedProject: Project | null = null;
	let ModalComp: typeof Modal | null = null;

	async function loadModal() {
		if (!ModalComp) {
			const mod = await import('$lib/components/Modal.svelte');
			ModalComp = mod.default;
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

<Header {profile} />
<Hero {cv} {exploreInfo} {profile} {profleTags} />
<Work {profile} {projects} on:open={(event) => openModal(event.detail)} />
<About {about} {profile} {stats} />
<Experience {experience} {profile} />
<Skills {skillGroups} {profile} />
<ContactForm {contact} {profile} />
{#if ModalComp && selectedProject}
	<ModalComp project={selectedProject} on:close={closeModal} />
{/if}
<Footer {profile} {socials} />

<style>
</style>
