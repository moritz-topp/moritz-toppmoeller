import antfu from "@antfu/eslint-config"
import tailwind from "eslint-plugin-tailwindcss"
import { globalIgnores } from "eslint/config"
import withNuxt from "./.nuxt/eslint.config.mjs"

export default withNuxt(
	antfu(
		{
			formatters: true,
			stylistic: {
				indent: "tab",
				quotes: "double",
			},
			vue: {
				overrides: {
					"vue/script-indent": [
						"error",
						"tab",
						{
							baseIndent: 1,
						},
					],
					"style/indent": "off",
					"vue/block-order": [
						"error",
						{
							order: ["template", "script", "style"],
						},
					],
				},
			},
		},
		{
			rules: {
				"no-alert": "off",
				"no-console": "off",
			},
		},
		tailwind.configs.recommended,
		{
			settings: {
				tailwindcss: {
					// `ui` holds the classes of Nuxt UI components
					attributes: ["class", "ui"],
					cssConfigPath: "./app/assets/main.css",
				},
			},
		},
	),
	globalIgnores([
		".pnpm-store/**",
		".nuxt/**",
		".output/**",
		".data/**",
		"node_modules/**",
		".playwright-mcp/**",
	]),
)
