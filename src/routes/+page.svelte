<script lang="ts">
	import About from '$lib/components/About.svelte';
	import ContactForm from '$lib/components/ContactForm.svelte';
	import Experience from '$lib/components/Experience.svelte';
	import Hero from '$lib/components/Hero.svelte';
	import Skills from '$lib/components/Skills.svelte';
</script>

<svelte:head>
	<title>Babajide</title>
	<meta name="description" content="Babajide Website" />
</svelte:head>

<Hero />
<About />
<Experience />
<Skills />
<ContactForm />

<style>
</style>
