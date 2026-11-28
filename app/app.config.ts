export default defineAppConfig({
	ui: {
		colors: {
			primary: "mt",
			secondary: "mtsecondary",
			neutral: "neutral",
		},
		// Pill buttons as in the former daisyUI theme
		button: {
			slots: {
				base: "rounded-full font-semibold justify-center",
			},
			// daisyUI outline buttons had a 2px border in the full colour
			compoundVariants: [
				{ color: "primary", variant: "outline", class: "ring-2 ring-primary" },
				{ color: "secondary", variant: "outline", class: "ring-2 ring-secondary" },
			],
		},
	},
})
