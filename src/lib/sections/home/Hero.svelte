<script>
	import { get } from '#lib/i18n.ts';

	const i18n = get();
</script>

<header class="bg-red-400">
	<h1>{i18n.t('home.hero.title')}</h1>
	<!-- This will become a rotational type animation -->
	<p>{i18n.t('home.hero.building')}</p>
	<p>{i18n.t('home.hero.exploring')}</p>
	<p>{i18n.t('home.hero.learning')}</p>
</header>
