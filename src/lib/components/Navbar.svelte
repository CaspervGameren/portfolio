<script lang="ts">
	import logo from '#lib/assets/logo-navbar.png';
	import { get } from '#lib/i18n.ts';

	const i18n = get();
</script>

<nav class="grid grid-cols-3 items-center justify-center gap-10">
	<div class="flex gap-5">
		<!-- Logo image / text goes here -->
		<img
			src={logo}
			alt={i18n.t('common.nav.logoAlt')}
		/>
		<h2 class="text-2xl">Casper van Gameren</h2>
	</div>

	<div>
		<ul class="flex gap-20">
			<li>
				<a href="/" class="nav-link">{i18n.t('common.nav.home')}</a>
			</li>
			<li>
				<a href="/" class="nav-link">{i18n.t('common.nav.projects')}</a>
			</li>
			<li>
				<a href="/" class="nav-link">{i18n.t('common.nav.contact')}</a>
			</li>
		</ul>
	</div>

	<div>
		<!-- Place for the action button within the navbar -->
	</div>
</nav>
