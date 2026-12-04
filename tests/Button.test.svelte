<script>
	import Button from '../src/lib/components/Button.svelte';
</script>

<Button
	class="primary sm"
	on:click={() => {
		// console.log('You click the button');
	}}
>
	<span data-testid="child">Click Me Now</span>
</Button>
