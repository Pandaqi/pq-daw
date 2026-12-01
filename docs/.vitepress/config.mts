import { defineConfig } from "vitepress";

export default defineConfig({
    title: "PQ DAW",
    description: "A small digital audio workstation in the browser: tracks, parts, effects, recording and offline rendering.",
    base: "/pq-daw/",
    cleanUrls: true,
    themeConfig: {
        nav: [
            { text: "Guide", link: "/guide/getting-started" },
            { text: "Reference", link: "/reference/api" },
        ],
        sidebar: [
            {
                text: "Guide",
                items: [
                    { text: "Getting started", link: "/guide/getting-started" },
                    { text: "Tracks, parts and effects", link: "/guide/interface" },
                    { text: "Scripting the DAW", link: "/guide/scripting" },
                    { text: "Recording and rendering", link: "/guide/recording" },
                    { text: "Hugo", link: "/guide/hugo" },
                ],
            },
            {
                text: "Reference",
                items: [
                    { text: "API", link: "/reference/api" },
                    { text: "Effects", link: "/reference/effects" },
                ],
            },
        ],
        socialLinks: [{ icon: "github", link: "https://github.com/Pandaqi/pq-daw" }],
        search: { provider: "local" },
        outline: { level: [2, 3] },
        editLink: {
            pattern: "https://github.com/Pandaqi/pq-daw/edit/main/docs/:path",
            text: "Edit this page on GitHub",
        },
        footer: {
            message: "Released under the MIT license.",
            copyright: "Made by Pandaqi.",
        },
    },
});
