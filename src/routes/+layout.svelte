<script lang="ts">
	import './layout.css';
	import favicon from '#lib/assets/favicon.svg';
	import type { LayoutProps } from './$types';
	import { Navbar, Footer } from '#lib/components/index.ts';
	import { use } from '#lib/i18n.ts';

	let { data, children }: LayoutProps = $props();

	use(() => data);
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<Navbar />
{@render children()}
<Footer />
