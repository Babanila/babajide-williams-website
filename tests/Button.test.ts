import { render, screen, within } from '@testing-library/svelte';
import { expect, test } from 'vitest';

import ButtonTest from './Button.test.svelte';

test('button with slot', () => {
	render(ButtonTest);

	const button = screen.getByRole('button');
	const child = within(button).getByTestId('child');

	expect(child).toBeInTheDocument();
});

test('button renders its slotted content', () => {
	render(ButtonTest);

	const button = screen.getByRole('button');

	expect(button).toBeInTheDocument();
	expect(button).toHaveTextContent('Click Me Now');
});
