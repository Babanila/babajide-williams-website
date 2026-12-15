<script lang="ts">
	import { browser } from '$app/environment';
	import { onDestroy } from 'svelte';
	import type { ProfileType } from '$lib/data/types';

	export let profile: ProfileType;

	const links = [
		{ href: '#work', label: 'Work' },
		{ href: '#about', label: 'About' },
		{ href: '#experience', label: 'Experience' },
		{ href: '#contact', label: 'Contact' }
	];

	let scrollY = 0;
	let isMenuOpen = false;

	$: scrolled = scrollY > 12;

	$: if (browser) {
		document.body.style.overflow = isMenuOpen ? 'hidden' : '';
	}

	onDestroy(() => {
		if (browser) {
			document.body.style.overflow = '';
		}
	});

	const closeMenu = () => {
		isMenuOpen = false;
	};
</script>

<svelte:window bind:scrollY />

<header class="navbar" class:elevated={scrolled || isMenuOpen}>
	<nav class="navbar-inner" aria-label="Primary">
		<a href="/" class="brand-link" on:click={closeMenu}>
			{profile.shortName}
			<span class="brand-full-name">
				{profile.name}
			</span>
		</a>

		<ul class="desktop-links">
			{#each links as link (link.href)}
				<li>
					<a href={link.href} class="nav-link">
						{link.label}
					</a>
				</li>
			{/each}
		</ul>

		<div class="availability-badge">
			<span class="ping-wrapper" aria-hidden="true">
				<span class="ping-ring"></span>
				<span class="ping-dot"></span>
			</span>
			<span class="availability-text">{profile.availability}</span>
		</div>

		<button
			type="button"
			class="menu-toggle"
			aria-expanded={isMenuOpen}
			aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
			on:click={() => (isMenuOpen = !isMenuOpen)}
		>
			{#if isMenuOpen}
				<svg
					width="18"
					height="18"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					stroke-width="2"
					stroke-linecap="round"
					stroke-linejoin="round"
					aria-hidden="true"
				>
					<path d="M18 6 6 18" />
					<path d="m6 6 12 12" />
				</svg>
			{:else}
				<svg
					width="18"
					height="18"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					stroke-width="2"
					stroke-linecap="round"
					stroke-linejoin="round"
					aria-hidden="true"
				>
					<line x1="4" x2="20" y1="12" y2="12" />
					<line x1="4" x2="20" y1="6" y2="6" />
					<line x1="4" x2="20" y1="18" y2="18" />
				</svg>
			{/if}
		</button>
	</nav>

	{#if isMenuOpen}
		<div class="mobile-drawer">
			<ul class="mobile-links">
				{#each links as link (link.href)}
					<li>
						<a href={link.href} class="mobile-link" on:click={closeMenu}>
							{link.label}
						</a>
					</li>
				{/each}
			</ul>
		</div>
	{/if}
</header>

<style>
	.navbar {
		position: fixed;
		inset: 0 0 auto 0;
		z-index: 50;
		background-color: transparent;
		border-bottom: 1px solid transparent;
		transition:
			background-color 300ms cubic-bezier(0.4, 0, 0.2, 1),
			border-color 300ms cubic-bezier(0.4, 0, 0.2, 1),
			backdrop-filter 300ms cubic-bezier(0.4, 0, 0.2, 1);
	}

	.navbar.elevated {
		background-color: var(--color-paper-translucent, rgba(250, 250, 249, 0.9));
		-webkit-backdrop-filter: blur(12px);
		backdrop-filter: blur(12px);
		border-bottom-color: var(--color-line, #e5e5e5);
	}

	.navbar-inner {
		box-sizing: border-box;
		max-width: 1280px;
		margin: 0 auto;
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 1rem 1.5rem;
	}

	@media (min-width: 768px) {
		.navbar-inner {
			padding-left: 3rem;
			padding-right: 3rem;
		}
	}

	@media (min-width: 1024px) {
		.navbar-inner {
			padding-left: 4rem;
			padding-right: 4rem;
		}
	}

	.brand-link {
		font-family: var(--font-display, inherit);
		font-size: 15px;
		font-weight: 600;
		letter-spacing: -0.025em;
		color: var(--color-ink, #141413);
		text-decoration: none;
	}

	.brand-full-name {
		margin-left: 0.5rem;
		display: none;
		font-family: var(--font-sans, sans-serif);
		font-size: 0.875rem;
		font-weight: 400;
		color: var(--color-muted, #625d51);
	}

	@media (min-width: 640px) {
		.brand-full-name {
			display: inline;
		}
	}

	.desktop-links {
		display: none;
		align-items: center;
		gap: 2rem;
		list-style: none;
		margin: 0;
		padding: 0;
	}

	@media (min-width: 768px) {
		.desktop-links {
			display: flex;
		}
	}

	.nav-link {
		font-size: 0.875rem;
		color: #525252;
		text-decoration: none;
		transition: color 150ms cubic-bezier(0.4, 0, 0.2, 1);
	}

	.nav-link:hover {
		color: var(--color-ink, #141413);
	}

	.availability-badge {
		display: none;
		align-items: center;
		gap: 0.75rem;
	}

	@media (min-width: 768px) {
		.availability-badge {
			display: flex;
		}
	}

	.ping-wrapper {
		position: relative;
		display: flex;
		height: 0.5rem;
		width: 0.5rem;
	}

	.ping-ring {
		position: absolute;
		display: inline-flex;
		height: 100%;
		width: 100%;
		border-radius: 9999px;
		background-color: #34d399;
		opacity: 0.6;
		animation: ping 1s cubic-bezier(0, 0, 0.2, 1) infinite;
	}

	.ping-dot {
		position: relative;
		display: inline-flex;
		height: 0.5rem;
		width: 0.5rem;
		border-radius: 9999px;
		background-color: #10b981;
	}

	.availability-text {
		font-size: 0.875rem;
		color: #525252;
	}

	.menu-toggle {
		display: inline-flex;
		height: 2.5rem;
		width: 2.5rem;
		align-items: center;
		justify-content: center;
		border-radius: 9999px;
		border: 1px solid var(--color-line, #e5e5e5);
		background: transparent;
		color: var(--color-ink, #141413);
		cursor: pointer;
		padding: 0;
	}

	@media (min-width: 768px) {
		.menu-toggle {
			display: none;
		}
	}

	.mobile-drawer {
		border-top: 1px solid var(--color-line, #e5e5e5);
		background-color: var(--color-paper, #fafaf9);
	}

	@media (min-width: 768px) {
		.mobile-drawer {
			display: none;
		}
	}

	.mobile-links {
		display: flex;
		flex-direction: column;
		list-style: none;
		margin: 0;
		padding: 1.5rem;
	}

	.mobile-link {
		display: block;
		padding: 0.75rem 0;
		font-family: var(--font-display, inherit);
		font-size: 1.5rem;
		font-weight: 600;
		letter-spacing: -0.025em;
		color: var(--color-ink, #141413);
		text-decoration: none;
	}

	@keyframes ping {
		75%,
		100% {
			transform: scale(2);
			opacity: 0;
		}
	}
</style>
