<script lang="ts">
	import type { ComponentType } from 'svelte';
	import type { HTMLButtonAttributes } from 'svelte/elements';

	export let type: HTMLButtonAttributes['type'] = 'button';
	export let disabled = false;
	export let icon: ComponentType | undefined = undefined;
	export let iconPosition: 'left' | 'right' = 'left';
</script>

<button
	{type}
	{disabled}
	on:click
	on:mouseover
	on:mouseenter
	on:mouseleave
	on:focus
	{...$$restProps}
>
	{#if icon && iconPosition === 'left'}
		<span class="btn-icon" aria-hidden="true">
			<svelte:component this={icon} />
		</span>
	{/if}

	<span class="btn-label">
		<slot />
	</span>

	{#if icon && iconPosition === 'right'}
		<span class="btn-icon" aria-hidden="true">
			<svelte:component this={icon} />
		</span>
	{/if}
</button>

<style>
	button {
		height: 50px;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		gap: 0.5rem;
		line-height: 1;
		color: #ffffff;
		border-radius: 6px;
		border: none;
		padding: 16px;
		font-family: inherit;
		cursor: pointer;
		transition:
			background-color 150ms ease,
			opacity 150ms ease,
			color 150ms ease;
	}

	button:disabled {
		opacity: 0.6;
		cursor: not-allowed;
	}

	.pill {
		height: auto;
		border-radius: 9999px;
		padding: 0.625rem 1.25rem;
		font-size: 0.875rem;
		font-weight: 500;
	}

	.btn-icon {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		flex-shrink: 0;
	}

	.btn-icon :global(svg) {
		width: 1.15rem;
		height: 1.15rem;
		display: block;
	}

	.btn-label {
		display: inline-flex;
		align-items: center;
		line-height: 1;
	}

	.primary {
		background-color: #141413;
	}
	.primary:hover:not(:disabled) {
		background-color: #3a86ff;
	}

	.secondary {
		background-color: #f1faee;
		color: #000000;
	}
	.secondary:hover:not(:disabled) {
		background-color: #95db4b;
	}

	.danger {
		background-color: #e86175;
	}
	.danger:hover:not(:disabled) {
		background-color: #e61232;
	}

	.ghost {
		background-color: transparent;
		color: #141413;
		font-weight: 600;
		height: auto;
		padding: 0;
	}
	.ghost:hover:not(:disabled) {
		color: #3a86ff;
	}

	.active {
		color: #3a86ff;
		text-decoration: underline;
	}

	.underline {
		text-decoration: underline;
	}

	.underline .btn-label {
		border-bottom: 2px solid transparent;
		transition: border-color 150ms cubic-bezier(0.4, 0, 0.2, 1);
	}

	.underline:hover:not(:disabled) .btn-label {
		border-bottom-color: currentColor;
	}

	.sm {
		font-size: 14px;
	}

	.md {
		font-size: 16px;
	}

	.lg {
		font-size: 18px;
	}

	.xl {
		font-size: 20px;
	}

	.xxl {
		font-size: 24px;
	}
</style>
