<script lang="ts">
    import type { Snippet } from 'svelte';
	import Header from './header.svelte';
	import Footer from './footer.svelte';

    let { children }: { children: Snippet } = $props();
</script>

<Header/>
<main>{@render children()}</main>
<Footer/>