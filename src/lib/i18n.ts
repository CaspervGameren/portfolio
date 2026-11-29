// src/lib/i18n.js
import { defineI18n } from 'sveltekit-i18n/kit';

/** @satisfies {import('sveltekit-i18n').Config} */
export const config = {
    initLocale: 'en',
    loaders: [
        {
            locale: ['en', 'nl'],
            namespace: 'common',
            loader: async ({ locale, namespace }) => (await import(`./translations/${locale}/${namespace}.json`)).default,
        },
    ],
};

export const { handle, load, use, get } = defineI18n(config, {
    preferredLocale: (event) => event.cookies?.get('lang'),
});