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
		border: #ffffff;
		padding: 16px;
		cursor: pointer;
	}

	.btn-icon {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		flex-shrink: 0;
	}

	/* Scale the child SVG to match the button's font size */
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
		background-color: #3a86ff;
	}
	.primary:hover {
		background-color: #1d3557;
	}

	.secondary {
		background-color: #f1faee;
	}
	.secondary:hover {
		background-color: #95db4b;
	}

	.danger {
		background-color: #e86175;
	}
	.danger:hover {
		background-color: #e61232;
	}

	.ghost {
		background-color: #ffffff;
		color: #000000;
		font-weight: bold;
	}
	.ghost:hover {
		color: #3a86ff;
	}

	.active {
		color: #3a86ff;
		text-decoration: underline;
	}

	.underline .btn-label {
		border-bottom: 2px solid transparent;
		transition: border-color 150ms cubic-bezier(0.4, 0, 0.2, 1);
	}

	.underline:hover .btn-label {
		border-bottom-color: currentColor;
	}

	.sm {
		font-size: 1em;
	}

	.lg {
		font-size: 2em;
	}
</style>
