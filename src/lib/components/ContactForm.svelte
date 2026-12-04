<script lang="ts">
	import Button from './Button.svelte';
	import ArrowUpRight from './icons/ArrowUpRight.svelte';
	import CheckBadge from './icons/CheckBadge.svelte';
	import { contact, profile } from '../../data';
	import type { Status } from '../../data';

	let status: Status = 'idle';
	let name = '';
	let email = '';
	let message = '';
	let error = '';

	const handleSubmit = async (event: SubmitEvent) => {
		event.preventDefault();
		error = '';

		if (!name.trim() || !email.trim() || !message.trim()) {
			error = contact.fieldError;
			return;
		}
		if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
			error = contact.emailError;
			return;
		}

		status = 'sending';
		try {
			const form = event.currentTarget as HTMLFormElement;
			const formData = new FormData(form);
			const object = Object.fromEntries(formData);
			const json = JSON.stringify(object);

			const response = await fetch('https://api.web3forms.com/submit', {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json',
					Accept: 'application/json'
				},
				body: json
			});

			const result = await response.json();

			if (result.success) {
				status = 'sent';
				name = '';
				email = '';
				message = '';
				form.reset();
			} else {
				status = 'idle';
				error = result.message || contact.resultError;
			}
		} catch (err) {
			// console.error('Form submission failed:', err);
			status = 'idle';
			error = contact.formFailedError;
		}
	};
</script>

<section id="contact" class="contact-section">
	<div class="contact-grid">
		<div class="contact-info">
			<p class="eyebrow">{contact.title}</p>
			<h2 class="heading">{contact.headline}</h2>
			<p class="description">{contact.description}</p>
			<a href="mailto:{profile.email}" class="email-link cta-link">
				<span>{profile.email}</span>
				<ArrowUpRight />
			</a>
		</div>

		<div class="contact-form-column">
			{#if status === 'sent'}
				<div class="success-card">
					<CheckBadge />
					<p class="success-title">{contact.sentHeadline}</p>
					<p class="success-body">{contact.sentMessage}</p>
					<Button type="button" class="ghost sm underline" on:click={() => (status = 'idle')}>
						{contact.resetButton}
					</Button>
				</div>
			{:else}
				<form on:submit|preventDefault={handleSubmit} class="contact-form" novalidate>
					<input
						type="hidden"
						name="access_key"
						value={import.meta.env.VITE_WEB3FORMS_ACCESS_KEY}
					/>
					<div class="input-row">
						<label class="field">
							<span class="field-label">{contact.nameLabel}</span>
							<input
								name="name"
								bind:value={name}
								class="field-input"
								placeholder={contact.namePlaceholder}
								autocomplete="name"
							/>
						</label>
						<label class="field">
							<span class="field-label">{contact.emailLabel}</span>
							<input
								name="email"
								bind:value={email}
								class="field-input"
								placeholder={contact.emailPlaceholder}
								autocomplete="email"
								type="email"
							/>
						</label>
					</div>

					<label class="field field-spaced">
						<span class="field-label">{contact.textareaLabel}</span>
						<textarea
							name="message"
							bind:value={message}
							rows="5"
							class="field-input field-textarea"
							placeholder={contact.textareaPlaceholder}
						></textarea>
					</label>

					{#if error}
						<p class="error-text" role="alert">{error}</p>
					{/if}

					<div class="form-actions">
						<Button type="submit" disabled={status === 'sending'} class="primary pill">
							{status === 'sending' ? contact.sendingMessage : contact.buttonMessage}
						</Button>
					</div>
				</form>
			{/if}
		</div>
	</div>
</section>

<style>
	.contact-section {
		box-sizing: border-box;
		padding: 4rem 1.5rem;
	}

	.contact-grid {
		max-width: 1280px;
		margin: 0 auto;
		display: grid;
		gap: 3.5rem;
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

	.description {
		margin: 1.25rem 0 0;
		max-width: 28rem;
		font-size: 15px;
		line-height: 1.625;
		color: #525252;
	}

	.email-link {
		margin-top: 2rem;
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
		font-family: var(--font-display, inherit);
		font-size: 1.25rem;
		font-weight: 600;
		letter-spacing: -0.025em;
		color: var(--color-ink, #141413);
		text-decoration: none;
	}

	.contact-form,
	.success-card {
		box-sizing: border-box;
		border-radius: 1rem;
		border: 1px solid var(--color-line, #e5e5e5);
		background-color: rgba(255, 255, 255, 0.6);
	}

	.contact-form {
		padding: 1.5rem;
	}

	.input-row {
		display: grid;
		gap: 1.25rem;
	}

	.field {
		display: block;
		font-size: 0.875rem;
	}

	.field-spaced {
		margin-top: 1.25rem;
	}

	.field-label {
		color: #737373;
	}

	.field-input {
		box-sizing: border-box;
		margin-top: 0.375rem;
		width: 100%;
		border: none;
		border-bottom: 1px solid var(--color-line, #e5e5e5);
		background-color: transparent;
		padding: 0.5rem 0;
		font-family: inherit;
		font-size: 1rem;
		color: var(--color-ink, #141413);
	}

	.field-input::placeholder {
		color: #d4d4d4;
	}

	.field-input:focus {
		outline: none;
		border-bottom-color: var(--color-ink, #141413);
	}

	.field-textarea {
		resize: none;
	}

	.error-text {
		margin: 0.75rem 0 0;
		font-size: 0.875rem;
		color: #dc2626;
	}

	.form-actions {
		margin-top: 1.5rem;
	}

	.success-card {
		display: flex;
		height: 100%;
		min-height: 280px;
		flex-direction: column;
		align-items: flex-start;
		justify-content: center;
		padding: 2rem;
	}

	.success-title {
		margin: 1rem 0 0;
		font-family: var(--font-display, inherit);
		font-size: 1.5rem;
		font-weight: 600;
		letter-spacing: -0.025em;
		color: var(--color-ink, #141413);
	}

	.success-body {
		margin: 0.5rem 0 1.5rem;
		max-width: 24rem;
		font-size: 0.875rem;
		line-height: 1.625;
		color: #525252;
	}

	@media (min-width: 640px) {
		.input-row {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
	}

	@media (min-width: 768px) {
		.heading {
			font-size: 2.6rem;
			line-height: 1.15;
		}

		.email-link {
			font-size: 1.5rem;
		}

		.contact-section {
			padding: 6rem 3rem;
		}

		.contact-form {
			padding: 2rem;
		}

		.field-input {
			font-size: 0.875rem;
		}
	}

	@media (min-width: 1024px) {
		.contact-grid {
			grid-template-columns: repeat(12, minmax(0, 1fr));
		}

		.contact-section {
			padding-left: 5rem;
			padding-right: 5rem;
		}

		.contact-info,
		.contact-form-column {
			grid-column: span 6 / span 6;
		}
	}
</style>
