import { defineConfig } from 'vitepress';

// https://vitepress.dev/reference/site-config
export default defineConfig({
    title: '40 Days of JS',
    description: 'Concepts · Traps · MCQs · Real Questions',
    themeConfig: {
        // https://vitepress.dev/reference/default-theme-config
        nav: [
            { text: 'Home', link: '/' },
            { text: 'Start Learning', link: '/Day01/Introduction.md' },
        ],

        sidebar: [
            {
                text: 'Learn JS',
                items: [
                    {
                        text: '1. Introduction to JavaScript',
                        link: '/Day01/Introduction.md',
                    },
                    {
                        text: '2. Variables and Datatypes',
                        link: '/Day02/VariablesandDatatypes.md',
                    },
                    {
                        text: '3. JavaScript Operators And Expressions',
                        link: '/Day03/JavaScriptOperatrsAndExpressions.md',
                    },
                ],
            },
        ],

        socialLinks: [
            { icon: 'github', link: 'https://github.com/theNazmulH' },
        ],
        footer: {
            message: 'JavaScript Deep Dive — 40 Days to Mastery',
            copyright: '© 2026 Nazmul. All rights reserved.',
        },

        lastUpdated: {
            text: 'Updated at',
            formatOptions: {
                dateStyle: 'full',
                timeStyle: 'medium',
            },
        },

        search: {
            provider: 'local',
        },
    },
});
