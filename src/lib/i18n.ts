import { type Config } from 'sveltekit-i18n';
import { defineI18n } from 'sveltekit-i18n/kit';

export const config = {
    initLocale: 'en',
    loaders: [
        {
            locale: ['en', 'nl'],
            namespace: ['common', 'home'],
            loader: async ({ locale, namespace }) => (await import(`./translations/${locale}/${namespace}.json`)).default,
        },
    ],
} as const satisfies Config;

export const { handle, load, use, get } = defineI18n(config, {
    preferredLocale: (event) => event.cookies?.get('lang'),
});