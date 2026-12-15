import { render, screen, fireEvent, waitFor } from '@testing-library/svelte';
import { expect, test, vi, beforeEach, afterEach } from 'vitest';
import ContactForm from '$lib/components/ContactForm.svelte';
import type { ContactType, ProfileType } from '$lib/data/types';

const mockContact: ContactType = {
	title: 'Contact',
	headline: "Let's build something.",
	description: 'I am open to work.',
	sentHeadline: 'Message received.',
	sentMessage: 'Thank you.',
	resetButton: 'Send another',
	nameLabel: 'Name',
	namePlaceholder: 'Your name',
	emailLabel: 'Email',
	emailPlaceholder: 'you@company.com',
	textareaLabel: 'Message',
	textareaPlaceholder: 'What are you building?',
	buttonMessage: 'Send message',
	sendingMessage: 'sending',
	fieldError: 'Please fill in every field.',
	emailError: 'That email does not look quite right.',
	resultError: 'Something went wrong.',
	formFailedError: 'Unable to submit the form. Please try again.'
};

const mockProfile: ProfileType = {
	name: 'Test User',
	shortName: 'TU',
	nickname: 'Test',
	role: 'Engineer',
	location: 'Test City',
	availability: 'Available',
	experience: '5+ years',
	email: 'test@test.com',
	phone: '+1 000 000 0000',
	headline: 'Headline',
	intro: 'Intro',
	value: 'Value',
	selectedWorkTitle: 'Work',
	selectedWorkHeading: 'Heading',
	selectedWorkDescription: 'Desc',
	experienceTitle: 'Experience',
	experienceHeading: 'Exp Heading',
	skillTitle: 'Skills',
	skillHeading: 'Skills Heading',
	footerNote: 'All rights reserved.',
	socials: { github: 'https://github.com' }
};

const mockFetch = vi.fn();

beforeEach(() => {
	mockFetch.mockReset();
	vi.stubGlobal('fetch', mockFetch);
});

afterEach(() => {
	vi.unstubAllGlobals();
});

test('renders form fields and submit button', () => {
	render(ContactForm, { props: { contact: mockContact, profile: mockProfile } });

	expect(screen.getByLabelText(mockContact.nameLabel)).toBeInTheDocument();
	expect(screen.getByLabelText(mockContact.emailLabel)).toBeInTheDocument();
	expect(screen.getByLabelText(mockContact.textareaLabel)).toBeInTheDocument();
	expect(screen.getByRole('button', { name: mockContact.buttonMessage })).toBeInTheDocument();
});

test('shows field error when submitting empty form', async () => {
	render(ContactForm, { props: { contact: mockContact, profile: mockProfile } });

	const button = screen.getByRole('button', { name: mockContact.buttonMessage });
	await fireEvent.click(button);

	expect(screen.getByRole('alert')).toHaveTextContent(mockContact.fieldError);
	expect(mockFetch).not.toHaveBeenCalled();
});

test('shows email error for invalid email', async () => {
	render(ContactForm, { props: { contact: mockContact, profile: mockProfile } });

	const nameInput = screen.getByLabelText(mockContact.nameLabel);
	const emailInput = screen.getByLabelText(mockContact.emailLabel);
	const messageInput = screen.getByLabelText(mockContact.textareaLabel);
	const button = screen.getByRole('button', { name: mockContact.buttonMessage });

	await fireEvent.input(nameInput, { target: { value: 'John' } });
	await fireEvent.input(emailInput, { target: { value: 'not-an-email' } });
	await fireEvent.input(messageInput, { target: { value: 'Hello' } });
	await fireEvent.click(button);

	expect(screen.getByRole('alert')).toHaveTextContent(mockContact.emailError);
	expect(mockFetch).not.toHaveBeenCalled();
});

test('submits form successfully and shows success state', async () => {
	mockFetch.mockResolvedValueOnce(
		new Response(JSON.stringify({ success: true }), { status: 200 })
	);

	render(ContactForm, { props: { contact: mockContact, profile: mockProfile } });

	const nameInput = screen.getByLabelText(mockContact.nameLabel);
	const emailInput = screen.getByLabelText(mockContact.emailLabel);
	const messageInput = screen.getByLabelText(mockContact.textareaLabel);
	const button = screen.getByRole('button', { name: mockContact.buttonMessage });

	await fireEvent.input(nameInput, { target: { value: 'John' } });
	await fireEvent.input(emailInput, { target: { value: 'john@test.com' } });
	await fireEvent.input(messageInput, { target: { value: 'Hello world' } });
	await fireEvent.click(button);

	expect(screen.getByRole('button')).toBeDisabled();

	await waitFor(() => {
		expect(screen.getByText(mockContact.sentHeadline)).toBeInTheDocument();
	});

	expect(mockFetch).toHaveBeenCalledTimes(1);
});

test('shows error state when submission fails', async () => {
	mockFetch.mockRejectedValueOnce(new Error('Network error'));

	render(ContactForm, { props: { contact: mockContact, profile: mockProfile } });

	const nameInput = screen.getByLabelText(mockContact.nameLabel);
	const emailInput = screen.getByLabelText(mockContact.emailLabel);
	const messageInput = screen.getByLabelText(mockContact.textareaLabel);
	const button = screen.getByRole('button', { name: mockContact.buttonMessage });

	await fireEvent.input(nameInput, { target: { value: 'John' } });
	await fireEvent.input(emailInput, { target: { value: 'john@test.com' } });
	await fireEvent.input(messageInput, { target: { value: 'Hello world' } });
	await fireEvent.click(button);

	await waitFor(() => {
		expect(screen.getByRole('alert')).toHaveTextContent(mockContact.formFailedError);
	});
});

test('reset button returns form to idle state after success', async () => {
	mockFetch.mockResolvedValueOnce(
		new Response(JSON.stringify({ success: true }), { status: 200 })
	);

	render(ContactForm, { props: { contact: mockContact, profile: mockProfile } });

	const nameInput = screen.getByLabelText(mockContact.nameLabel);
	const emailInput = screen.getByLabelText(mockContact.emailLabel);
	const messageInput = screen.getByLabelText(mockContact.textareaLabel);
	const button = screen.getByRole('button', { name: mockContact.buttonMessage });

	await fireEvent.input(nameInput, { target: { value: 'John' } });
	await fireEvent.input(emailInput, { target: { value: 'john@test.com' } });
	await fireEvent.input(messageInput, { target: { value: 'Hello world' } });
	await fireEvent.click(button);

	await waitFor(() => {
		expect(screen.getByText(mockContact.sentHeadline)).toBeInTheDocument();
	});

	const resetButton = screen.getByRole('button', { name: mockContact.resetButton });
	await fireEvent.click(resetButton);

	expect(screen.getByRole('button', { name: mockContact.buttonMessage })).toBeInTheDocument();
	expect(screen.queryByRole('alert')).not.toBeInTheDocument();
});
