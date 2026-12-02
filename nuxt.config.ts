import { defineOrganization } from "nuxt-schema-org/schema"
import { defineNuxtConfig } from "nuxt/config"
import deMessages from "./i18n/locales/de.json" with { type: "json" }

export default defineNuxtConfig({
	aiReady: false,
	colorMode: {
		preference: "system",
		storage: "sessionStorage",
		storageKey: "nuxt-color-mode",
	},
	css: ["~/assets/main.css"],
	eslint: {
		config: {
			standalone: false,
		},
	},
	fonts: {
		families: [
			{ name: "Avenir Next", provider: "none" },
			{
				name: "Nunito Sans",
				provider: "bunny",
				global: true,
				preload: false,
				weights: [400, 500, 600, 700],
			},
		],
	},
	i18n: {
		strategy: "prefix_except_default",
		defaultLocale: "de",
		baseUrl: "https://www.moritz-topp.de",
		langDir: "locales",
		customRoutes: "meta",
		detectBrowserLanguage: {
			useCookie: false,
			alwaysRedirect: true,
			fallbackLocale: "de",
		},
		locales: [
			{
				code: "de",
				language: "de-DE",
				name: "Deutsch",
				file: "de.json",
			},
			{
				code: "en",
				language: "en-US",
				name: "English",
				file: "en.json",
			},
		],
	},
	icon: {
		clientBundle: {
			scan: true,
		},
	},
	image: {
		// Images are only generated while prerendering, there is no IPX (and no sharp) at runtime
		provider: "ipxStatic",
		quality: 80,
	},
	modules: [
		"@nuxt/eslint",
		"@nuxt/image",
		"@nuxt/ui",
		"@nuxtjs/i18n",
		"@nuxtjs/seo",
	],
	nitro: {
		compressPublicAssets: true,
		prerender: {
			crawlLinks: true,
			routes: ["/"],
		},
	},
	ogImage: {
		enabled: false,
	},
	robots: {
		blockNonSeoBots: true,
		credits: false,
	},
	routeRules: {
		// Favicons rarely change
		"/apple-touch-icon.png": {
			headers: { "cache-control": "public, max-age=31536000" },
		},
		"/favicon-96x96.png": {
			headers: { "cache-control": "public, max-age=31536000" },
		},
		"/favicon.ico": {
			headers: { "cache-control": "public, max-age=31536000" },
		},
		"/favicon.svg": {
			headers: { "cache-control": "public, max-age=31536000" },
		},
		// Preview image of shared links, found and set by Nuxt SEO (public/og-image.jpg)
		"/og-image.jpg": {
			headers: { "cache-control": "public, max-age=2592000" },
		},
		// Image variants, all generated while prerendering
		"/_ipx/**": {
			headers: { "cache-control": "public, max-age=2592000" },
		},
	},
	runtimeConfig: {
		mail: {
			host: "",
			port: 465,
			user: "",
			pass: "",
			to: "",
			from: "",
		},
	},
	schemaOrg: {
		identity: defineOrganization({
			name: "Moritz Toppmöller",
			url: "https://www.moritz-topp.de",
			logo: "/apple-touch-icon.png",
			address: {
				"@type": "PostalAddress",
				"streetAddress": "Nordhorner Str. 31",
				"addressLocality": "Gütersloh",
				"addressRegion": "NRW",
				"postalCode": "33335",
				"addressCountry": "DE",
			},
			email: "info@moritz-topp.de",
		}),
	},
	site: {
		...deMessages.nuxtSiteConfig,
		defaultLocale: "de-DE",
		url: "https://www.moritz-topp.de/",
		trailingSlash: false,
	},
	sitemap: {
		cacheMaxAgeSeconds: 86400,
		credits: false,
		xsl: false,
		zeroRuntime: true,
	},
	skewProtection: false,
	typescript: {
		typeCheck: "build",
	},
	// The dev server has no prerendering, so it processes images on request
	$development: {
		image: {
			provider: "ipx",
		},
	},
	compatibilityDate: "2026-11-30",
})
