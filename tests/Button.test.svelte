<script>
	import Button from '../src/routes/Button.svelte';
</script>

<Button
	class="primary sm"
	on:click={() => {
		console.log('You click the button');
	}}
>
	<span data-testid="child">Click Me Now</span>
</Button>
