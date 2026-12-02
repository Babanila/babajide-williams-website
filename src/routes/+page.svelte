<script lang="ts">
	import cv from '$lib/pdf/Babajide_Williams_CV.pdf';
	import profile_image from '$lib/images/profile-image.jpeg';
	import Button from './Button.svelte';
	import ContactForm from './ContactForm.svelte';
	import Modal from './Modal.svelte';
	import {
		contactDetails,
		educationDetails,
		experienceDetails,
		home,
		infos,
		portfolioItems,
		projectDetails,
		skills,
		socialConnections
	} from '../data';
	import type { PortfolioItem } from '../data';

	let showModal = false;
	let serviceTypeInput = '';

	function getFilteredPortfolio(portfolios: PortfolioItem[], stringToMatch: string) {
		if (stringToMatch) {
			return portfolios.filter((portfolio) => {
				return (
					portfolio.serviceType.toLowerCase().includes(stringToMatch.toLowerCase()) ||
					portfolio.serviceType.includes(stringToMatch.toUpperCase())
				);
			});
		} else {
			return portfolios;
		}
	}

	function filterButton(input: string) {
		serviceTypeInput = input;
		return null;
	}
</script>

<svelte:head>
	<title>Home</title>
	<meta name="description" content="Babajide CV" />
</svelte:head>

<section id="Home" class="home-section">
	<div class="two-column">
		<div class="column left">
			<slot name="left">
				<div class="column-wrapper">
					<h1><span class="point">{home.title}</span></h1>
					<div class="opacity-box">
						<p>{home.introMessageOne}</p>
						<br />
						<p>{home.introMessageTwo}</p>
					</div>

					<div class="my-info">
						{#each infos as info}
							<p class="t-shape">
								<span class="span-title">{info}</span>
								<span>{home[`${info}`]}</span>
							</p>
						{/each}
						<p>
							<span class="span-title">Social</span>
							{#each socialConnections as sc}
								<span class="span-icons">
									<a target="_blank" href={home[sc.name]} class="icons-wrapper">
										<img src={sc.icon} alt={sc.name} class="icon-svg" />
									</a>
								</span>
							{/each}
						</p>
					</div>

					<div class="home-btns">
						<Button class="primary sm" on:click={() => (showModal = true)}>Contact me</Button>

						<a download="Babajide_Wiliams_CV.pdf" target="_blank" href={cv}>
							<Button class="danger sm" on:click={() => {}}>Download CV</Button>
						</a>
					</div>
				</div>
			</slot>
		</div>
		<div class="column right">
			<slot name="right">
				<div class="column-wrapper">
					<picture>
						<img src={profile_image} alt="profile_image" class="img-responsive" />
					</picture>
				</div>
			</slot>
		</div>
	</div>

	<Modal bind:showModal>
		<ContactForm
			title="Contact Form"
			description={contactDetails.description}
			submitWord="Submit"
		/>
	</Modal>
</section>

<section id="Skills" class="skills-section">
	<h2 class="section-title">{skills.title}</h2>
	<p class="skills-description">{skills.description}</p>

	<div class="skills-grid">
		{#each skills.types as { name, details }}
			<div class="skill-section">
				<h3>{name}</h3>
				<p>{details}</p>
			</div>
		{/each}
	</div>
</section>

<section id="Experience" class="experience-section">
	<div class="content-wrapper">
		<div class="left-column">
			<h2 class="section-title">Experience</h2>
			<p>
				I collaborate with startups, established organizations, and companies across the health,
				e-commerce, retail, and SaaS sectors to develop digital solutions that empower clients to
				tackle challenges and foster meaningful connections with millions of users daily.
			</p>
		</div>
		<div class="right-column">
			{#each experienceDetails as experience}
				<div class="experience-item">
					<h2 class="section-inner-title">
						{experience.title} | <span class="company">{experience.company}</span> |
						<span class="company">{experience.location}</span>
					</h2>
					<p class="date">{experience.date}</p>
					<p class="date"><b>Responsibilities</b></p>
					{#each experience.descriptions as description}
						<p class="description">• {description}</p>
					{/each}
				</div>
			{/each}
		</div>
	</div>
</section>

<section id="Education" class="education-section">
	<div class="content-wrapper">
		<div class="left-column">
			<h2 class="section-title">Education</h2>
			<p>
				All my life I have been driven by my strong belief that education is important. I try to
				learn something new every single day.
			</p>
		</div>
		<div class="right-column">
			{#each educationDetails as edu (edu.title)}
				<div class="experience-item">
					<h2 class="section-inner-title">{edu.title}</h2>
					<p class="education-institution">{edu.institution}</p>
					<p class="description">{edu.description}</p>
					<p class="date">{edu.date}</p>
				</div>
			{/each}
		</div>
	</div>
</section>

<section id="Project" class="project-section">
	<div class="content-wrapper">
		<div class="left-column">
			<h2 class="section-title">Projects</h2>
			<p>
				These projects showcase my ability to build scalable, user-centered solutions across
				different industries, from healthcare to environmental protection.
			</p>
		</div>
		<div class="right-column">
			{#each projectDetails as project}
				<div class="experience-item">
					<h2 class="section-inner-title">{project.title}</h2>

					{#each project.descriptions as description}
						<p class="description">• {description}</p>
					{/each}
				</div>
			{/each}
		</div>
	</div>
</section>

<section id="Portfolio" class="portfolio-section">
	<h2 class="section-title">Portfolio</h2>
	<div class="filter-menu">
		<button class:active={serviceTypeInput === ''} on:click={() => filterButton('')}
			>All Projects</button
		>
		<button class:active={serviceTypeInput === 'frontend'} on:click={() => filterButton('frontend')}
			>Frontend</button
		>
		<button class:active={serviceTypeInput === 'backend'} on:click={() => filterButton('backend')}
			>Backend</button
		>
		<button class:active={serviceTypeInput === 'full'} on:click={() => filterButton('full')}
			>Full stack</button
		>
	</div>
	<div class="portfolio-grid">
		{#each getFilteredPortfolio(portfolioItems, serviceTypeInput) as item}
			<a target="_blank" href={item.gitUrl} class="portfolio-anchor">
				<div class="portfolio-item">
					<img src={item.imageUrl} alt={item.title} />
					<h3>{item.title}</h3>
					<p>{item.date}</p>
				</div>
			</a>
		{/each}
	</div>
</section>

<section id="Contact" class="contact-section">
	<div class="content-wrapper">
		<div class="left-column">
			<h2 class="section-title">{contactDetails.title}</h2>
			<p>
				{contactDetails.description}
			</p>
		</div>
		<div class="right-column">
			<ContactForm submitWord="Send Message" />
		</div>
	</div>
</section>

<style>
	.home-section {
		padding: 20px;
		max-width: 1200px;
		margin: 0 auto;
		margin-top: 60px;
		/* border-bottom: 1px solid #e3e3e3; */
	}

	.two-column {
		display: flex;
		flex-direction: column-reverse;
		gap: 20px;
	}

	.column {
		flex: 1;
		padding: 10px;
	}

	.column.left {
		display: flex;
		flex-direction: column;
		justify-content: center;
	}

	.column.right {
		display: flex;
		justify-content: center;
		align-items: center;
	}

	.column-wrapper {
		width: 100%;
	}

	h1 {
		font-size: 40px;
		margin-bottom: 16px;
	}

	.opacity-box {
		margin-bottom: 32px;
		opacity: 0.9;
	}

	.my-info p {
		margin: 8px 0;
		display: flex;
		align-items: center;
		gap: 32px;
	}

	.t-shape {
		width: 100%;
		max-width: 300px;
		display: flex;
		justify-content: space-between;
	}

	.span-title {
		font-weight: bold;
		text-transform: capitalize;
		margin-right: 10px;
	}

	.span-icons {
		margin-top: 10px;
	}

	.icon-svg {
		width: 24px;
		height: 24px;
	}

	.home-btns {
		display: flex;
		gap: 10px;
		margin-top: 40px;
	}

	.img-responsive {
		max-width: 100%;
		height: auto;
		border-radius: 50%;
		border: 2px solid #ddd;
	}

	.section-title {
		font-size: 32px;
		font-weight: bold;
		margin-bottom: 8px;
	}

	.skills-section {
		display: flex;
		flex-direction: column;
		align-items: center;
		padding: 40px 20px;
		text-align: center;
	}

	.skills-description {
		font-size: 20px;
		margin-bottom: 32px;
		max-width: 600px;
	}

	.skills-grid {
		display: grid;
		grid-template-columns: 1fr;
		gap: 24px;
		width: 100%;
		max-width: 1200px;
	}

	.skill-section {
		padding: 15px;
		border: 1px solid #ddd;
		border-radius: 8px;
		background-color: #f9f9f9;
	}

	.skill-section h3 {
		font-size: 20px;
		margin-bottom: 12px;
	}

	.skill-section p {
		font-size: 16px;
		line-height: 1.5;
	}

	.contact-section,
	.project-section,
	.education-section,
	.experience-section {
		padding: 40px 20px;
		max-width: 1200px;
		margin: 0 auto;
	}

	.section-inner-title {
		font-weight: bold;
	}

	.content-wrapper {
		display: flex;
		flex-direction: column;
		gap: 20px;
	}

	.left-column {
		flex: 1;
	}

	.right-column {
		flex: 2;
	}

	.experience-item {
		margin-bottom: 20px;
		border-bottom: 1px solid #e3e3e3;
	}

	.company {
		color: #666666;
		font-weight: normal;
		font-style: italic;
	}

	.date {
		color: #666666;
		font-size: 16px;
	}

	.description {
		margin-top: 5px;
	}

	h1 {
		font-size: 32px;
		margin-bottom: 16px;
	}

	.filter-menu {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: 8px;
		margin-bottom: 32px;
	}

	.portfolio-section {
		padding: 40px 20px;
		display: flex;
		flex-direction: column;
	}

	.portfolio-grid {
		max-width: 400px;
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
		gap: 32px;
	}

	.portfolio-anchor {
		text-decoration: none;
		color: #1d3557;
	}
	.portfolio-anchor:hover {
		color: #3a86ff;
	}

	.portfolio-item {
		box-shadow: 0px 4px 12px rgba(0, 0, 0, 0.1);
		border-radius: 8px;
		overflow: hidden;
		background: #fff;
		transition: transform 0.2s;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		padding: 16px 0;
	}

	.portfolio-item img {
		width: 100px;
		height: 100px;
	}

	.portfolio-item:hover {
		transform: translateY(-5px);
	}

	.portfolio-item h3 {
		margin: 16px;
		font-size: 20px;
	}

	.portfolio-item p {
		margin: 0 16px 16px;
		color: #666;
	}

	button {
		background-color: #ffffff;
		color: #000000;
		font-weight: bold;
		border: none;
		cursor: pointer;
	}

	button:hover {
		color: #3a86ff;
	}

	.active {
		color: #3a86ff;
		text-decoration: underline;
	}

	/* Medium screens (tablets) */
	@media (min-width: 768px) {
		.two-column {
			flex-direction: row;
			gap: 40px;
		}

		h1 {
			font-size: 48px;
		}

		.column.right {
			justify-content: flex-end;
		}
		.skills-grid {
			grid-template-columns: 1fr 1fr;
		}

		.content-wrapper {
			flex-direction: row;
			gap: 40px;
		}

		.filter-menu {
			flex-direction: row;
			gap: 16px;
		}

		.portfolio-section {
			padding: 40px 120px;
			display: flex;
			flex-direction: column;
		}
	}

	/* Large screens (desktops) */
	@media (min-width: 1024px) {
		.two-column {
			gap: 60px;
		}

		.img-responsive {
			width: 300px;
			height: 300px;
		}

		.skills-grid {
			grid-template-columns: 1fr 1fr 1fr 1fr;
		}

		.content-wrapper {
			gap: 60px;
		}

		.portfolio-grid {
			max-width: 1200px;
			display: grid;
			grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
			gap: 32px;
		}
	}
</style>
