import { defineConfig, type DefaultTheme } from 'vitepress'
import fs from 'fs'
import llmstxt from 'vitepress-plugin-llms'

export default defineConfig({
    title: '*.geo.admin.ch',
    sitemap: { hostname: 'https://docs.geo.admin.ch/' },
    description: 'Technical Documentation about *.geo.admin.ch',
    /*
        Prepend a base path such that links still work when the page is built for the
        preview in a PR ('test link' in the PR description).

        For example, VITE_BASE_URL would be set to '/preview/feat-pb-1234-my-branch/'
        for a link like this:

        https://sys-docs.dev.bgdi.ch/preview/feat-pb-1234-my-branch/index.html
        */
    base: process.env.VITE_BASE_URL || '/',
    head: [
        ['link', { rel: 'icon', href: '/favicon.ico' }],
        // adds Open Graph tags for link previews in social media
        ['meta', { property: 'og:url', content: 'https://docs.geo.admin.ch/' }],
        ['meta', { property: 'og:type', content: 'website' }],
        [
            'meta',
            {
                property: 'og:description',
                content:
                    'Technical documentation on web services and components to interact with the Federal Spatial Data Infrastructure (FSDI).',
            },
        ],
        [
            'meta',
            {
                property: 'og:image',
                content: 'https://docs.geo.admin.ch/swisstopo_map_landscape.png',
            },
        ],
        [
            'meta',
            {
                name: 'google-site-verification',
                content: 'IuPnZ3S0PNfvJ3Qi-IHG36q2lQ5UIvdQ-7q0_jOVZb8',
            },
        ],
    ],
    transformHead(ctx) {
        // adds dynamic og:title based on page title
        const isHomePage = ctx.pageData.relativePath === 'index.md'
        const ogTitle = isHomePage
            ? `Tech Docs - *.geo.admin.ch`
            : `${ctx.pageData.title} | Tech Docs`
        const head = ctx.head
        head.push(['meta', { property: 'og:title', content: ogTitle }])
        return head
    },
    ignoreDeadLinks: 'localhostLinks',
    vite: {
        plugins: [
            // Generates llms.txt, llms-full.txt and one .md file per page for AI agents.
            llmstxt({
                domain: 'https://docs.geo.admin.ch',
                // Release notes have numeric titles, which the plugin cannot read.
                ignoreFiles: ['releases/**'],
                // The same rules are in get-started/overview.md and in the CloudFront llms.txt
                // of geoadmin/infra-terraform-bgdi. Change them together.
                details: `## Rules for AI agents and generated code

- Use identify, find and search for interactive use only: one user, one map click or one query.
- Do not loop over a grid of bounding boxes to export a layer. We block clients that do this.
- To get all features of a layer, download the dataset from the STAC API: https://data.geo.admin.ch/api/stac/v1/ (for humans: STAC Browser https://data.geo.admin.ch/browser/index.html)
- The STAC collection ID can differ from the layer ID. Example: layer ch.bfs.volkszaehlung-gebaeudestatistik_gebaeude is in collection ch.bfs.statistik-gebaeude_wohnungen. The layer legend links to the download: https://api3.geo.admin.ch/rest/services/api/MapServer/{layerId}/legend
- Send a User-Agent header with your application name and a contact (e-mail or URL).
- If you get HTTP 429, wait and retry with exponential backoff: https://docs.geo.admin.ch/get-started/retry.html. If you get HTTP 403, stop.
- Terms of use and fair use: https://www.geo.admin.ch/en/general-terms-of-use-fsdi
- High volume or special needs: contact webgis@swisstopo.ch before you start.`,
            }),
        ],
        build: {
            // We add this to avoid the warning '(!) Some chunks are larger than 500 kB after minification.'
            chunkSizeWarningLimit: 1000,
        },
    },
    themeConfig: {
        // https://vitepress.dev/reference/default-theme-config

        logo: { src: '/icon-ch.svg', width: 24, height: 24 },
        lastUpdated: {
            formatOptions: {
                dateStyle: 'medium',
                timeStyle: 'short',
            },
        },
        editLink: {
            text: 'Edit this page on GitHub',
            pattern: 'https://github.com/geoadmin/doc-tech/edit/master/:path',
        },
        sidebar: [
            {
                text: 'Get Started',
                collapsed: false,
                items: [
                    { text: 'Overview', link: '/get-started/overview' },
                    { text: 'Retrying Failed Requests', link: '/get-started/retry' },
                ],
            },
            {
                text: 'Explore Data',
                collapsed: false,
                items: exploreDataItems(),
            },
            {
                text: 'Access Data',
                collapsed: false,
                items: accessDataItems(),
            },
            {
                text: 'Visualize Data',
                collapsed: false,
                items: visualizeDataItems(),
            },
            {
                text: 'Download Data',
                collapsed: false,
                items: downloadDataItems(),
            },
            {
                text: 'Map Viewer',
                collapsed: false,
                items: mapViewerItems(),
            },
            {
                text: 'Release Notes',
                collapsed: false,
                items: releaseNotesItems(),
            },
            {
                text: 'Terms of use',
                link: 'https://www.geo.admin.ch/en/general-terms-of-use-fsdi',
            },
            {
                text: 'Status Page',
                link: '/page/status-page',
            },
            {
                text: 'End-of-Life',
                link: '/page/end-of-life',
            },
            {
                text: 'Get Help',
                link: '/page/get-help',
            },
        ],
        socialLinks: [{ icon: 'github', link: 'https://github.com/geoadmin/doc-tech' }],

        search: {
            provider: 'local',
        },
    },
})

function releaseNotesItems() {
    return [
        {
            text: 'Software Updates',
            items: [
                {
                    text: 'web-mapviewer',
                    link: 'https://github.com/geoadmin/web-mapviewer/releases',
                },
                {
                    text: 'mf-chsdi3',
                    link: 'https://github.com/geoadmin/mf-chsdi3/releases',
                },
                {
                    text: 'service-stac',
                    link: 'https://github.com/geoadmin/service-stac/releases',
                },
            ],
        },
        { text: 'Data Updates', items: loadReleasesSidebarData() },
    ]
}

// loads the sidebar data in releases.json after the script has been run (.scripts/releases-sidebar.ts)
function loadReleasesSidebarData() {
    const numberOfItems = 6 // Number of items to show in the sidebar
    if (!fs.existsSync('./releases/releases-sidebar.json')) {
        return {}
    }
    const sidebarData = JSON.parse(
        fs.readFileSync('./releases/releases-sidebar.json', 'utf-8')
    ).slice(0, numberOfItems)
    sidebarData.push({
        text: 'All Releases',
        link: '/releases/release-notes',
    })
    return sidebarData
}

function exploreDataItems(): DefaultTheme.SidebarItem[] {
    return [
        { text: 'Get Layer Metadata', link: '/explore-data/get-layer-metadata' },
        { text: 'Get Layer Attributes', link: '/explore-data/get-layer-attributes' },
        { text: 'Get Layer Attribute Values', link: '/explore-data/get-layer-attribute-values' },
        { text: 'Get Layer Legend', link: '/explore-data/get-layer-legend' },
    ]
}

function accessDataItems(): DefaultTheme.SidebarItem[] {
    return [
        {
            text: 'Features',
            items: [
                {
                    text: 'Identify Features',
                    link: '/access-data/identify-features',
                },
                { text: 'Find Features', link: '/access-data/find-features' },
                { text: 'Get Features', link: '/access-data/get-features' },
                {
                    text: 'Get HTML Popup',
                    link: '/access-data/get-html-popup',
                },
            ],
        },
        {
            text: 'Search',
            link: '/access-data/search',
        },
        {
            text: 'Elevation Data',
            items: [
                { text: 'Get Point Height', link: '/access-data/get-point-height' },
                { text: 'Get Elevation Profile', link: '/access-data/get-elevation-profile' },
            ],
        },
    ]
}

function visualizeDataItems(): DefaultTheme.SidebarItem[] {
    return [
        { text: 'WMS', link: '/visualize-data/wms' },
        { text: 'WMTS', link: '/visualize-data/wmts' },
        { text: 'XYZ', link: '/visualize-data/xyz' },
        {
            text: 'Vector Tiles',
            link: '/visualize-data/vector-tiles',
        },
        {
            text: 'Terrain Service',
            link: '/visualize-data/terrain-service',
        },
        {
            text: '3D Tiles',
            link: '/visualize-data/3d-tiles',
        },
    ]
}

function downloadDataItems(): DefaultTheme.SidebarItem[] {
    return [
        {
            text: 'STAC API',
            items: [
                { text: 'Overview', link: '/download-data/stac-api/overview' },
                { text: 'Authentication', link: '/download-data/stac-api/authentication' },
                { text: 'Asset Upload', link: '/download-data/stac-api/asset-upload' },
                { text: 'Compression', link: '/download-data/stac-api/compression' },
                {
                    text: 'Supported Media Types',
                    link: '/download-data/stac-api/supported-media',
                },
                { text: 'Caching', link: '/download-data/stac-api/caching' },
                { text: 'Large Assets (> 50 GB)', link: '/download-data/stac-api/large-assets' },
                { text: 'Offline Tiles (PMTiles)', link: '/download-data/stac-api/pmtiles' },
                { text: 'Item Expiration', link: '/download-data/stac-api/item-expiration' },
                { text: 'Migrate v0.9 to v1', link: '/download-data/stac-api/migrate09-10' },
                {
                    text: 'API Specs',
                    link: 'https://data.geo.admin.ch/api/stac/static/spec/v1/api.html',
                },
            ],
        },
    ]
}

function mapViewerItems(): DefaultTheme.SidebarItem[] {
    return [
        { text: 'Embed in an iframe', link: '/map-viewer/embed-in-an-iframe' },
        { text: 'URL Parameters', link: '/map-viewer/url-parameters' },
        {
            text: 'Javascript API',
            link: '/map-viewer/javascript-api',
        },
    ]
}
