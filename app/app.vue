<template>
	<UApp :locale="uiLocale">
		<div class="min-h-screen bg-muted">
			<div class="flex flex-col md:flex-row">
				<aside class="md:w-1/3">
					<div class="relative top-0 h-64 overflow-hidden md:sticky md:h-screen">
						<t-img
							src="/ipx/hero.webp"
							:width="773"
							:height="1080"
							alt=""
							loading="eager"
							class="size-full object-top md:object-center"
						/>
					</div>
				</aside>

				<div class="flex min-h-screen flex-1 flex-col bg-default md:w-2/3">
					<header class="border-b border-default px-6 py-8 text-center md:text-left">
						<NuxtLinkLocale to="/" class="mx-auto block w-full max-w-5xl">
							<!-- Pages other than the home page have their own h1 -->
							<component :is="isHome ? 'h1' : 'p'" class="my-2 text-3xl font-bold md:text-4xl">
								Moritz Toppmöller
							</component>
							<p class="text-base opacity-80">
								{{ t("system.subtitle") }}
							</p>
						</NuxtLinkLocale>
						<div class="mt-4 flex flex-wrap justify-center gap-2 md:justify-start">
							<UButton
								v-for="link in profileLinks"
								:key="link.id"
								:to="link.href"
								target="_blank"
								:aria-label="link.id"
								:icon="link.icon"
								:label="link.id"
								color="secondary"
								variant="outline"
								size="sm"
								class="h-8 px-3.5 text-xs font-medium ring-2 hover:bg-transparent hover:text-primary hover:ring-primary"
								:ui="{ leadingIcon: 'size-[1.1em]' }"
							/>
						</div>
					</header>

					<main id="main" class="flex-1 bg-muted p-6">
						<div class="mx-auto w-full max-w-5xl">
							<NuxtPage />
						</div>
					</main>

					<footer class="border-t border-default p-6 text-sm">
						<div class="mx-auto w-full max-w-5xl">
							<div class="flex flex-col items-center gap-6 text-center md:flex-row md:justify-between">
								<div class="flex flex-col gap-2">
									<nav class="flex flex-wrap gap-3">
										<NuxtLinkLocale class="hover:text-primary hover:underline" to="/impressum">
											{{
												t("system.imprint")
											}}
										</NuxtLinkLocale>
										<NuxtLinkLocale class="hover:text-primary hover:underline" to="/datenschutz">
											{{
												t("system.privacy")
											}}
										</NuxtLinkLocale>
										<NuxtLinkLocale class="hover:text-primary hover:underline" to="/agb">
											{{
												t("system.terms")
											}}
										</NuxtLinkLocale>
									</nav>
								</div>

								<div class="flex flex-row gap-6 md:items-center">
									<UFieldGroup class="self-center" role="group" :aria-label="t('system.language')">
										<UButton
											color="primary"
											size="sm"
											:variant="locale === 'de' ? 'solid' : 'outline'"
											:aria-pressed="locale === 'de'"
											aria-label="Sprache Deutsch"
											@click="navigateTo(switchLocalePath('de'))"
										>
											DE
										</UButton>
										<UButton
											color="primary"
											size="sm"
											:variant="locale === 'en' ? 'solid' : 'outline'"
											:aria-pressed="locale === 'en'"
											aria-label="Language English"
											@click="navigateTo(switchLocalePath('en'))"
										>
											EN
										</UButton>
									</UFieldGroup>

									<ClientOnly>
										<UFieldGroup class="self-center" role="group" :aria-label="t('system.theme')">
											<UButton
												icon="lucide:sun"
												color="primary"
												size="sm"
												:variant="colorMode.value === 'light' ? 'solid' : 'outline'"
												:aria-pressed="colorMode.value === 'light'"
												aria-label="Lichtmodus aktivieren"
												@click="setTheme('light')"
											/>
											<UButton
												icon="lucide:moon"
												color="primary"
												size="sm"
												:variant="colorMode.value === 'dark' ? 'solid' : 'outline'"
												:aria-pressed="colorMode.value === 'dark'"
												aria-label="Dunkelmodus aktivieren"
												@click="setTheme('dark')"
											/>
										</UFieldGroup>
									</ClientOnly>
								</div>
							</div>
						</div>
					</footer>
				</div>
			</div>
		</div>
	</UApp>
</template>

<script setup lang="ts">
	import { de, en } from "@nuxt/ui/locale"

	const { t, locale } = useI18n()
	const uiLocale = computed(() => locale.value === "en"
		? en
		: de)
	const switchLocalePath = useSwitchLocalePath()
	const localePath = useLocalePath()
	const route = useRoute()
	const isHome = computed(() => route.path === localePath("/"))
	const localeHead = useLocaleHead()

	useHead(() => localeHead.value)

	useSeoMeta({
		titleTemplate: computed(() => `%s | ${t("system.title")}`),
		description: () => t("nuxtSiteConfig.description"),
	})

	const colorMode = useColorMode()
	function setTheme(mode: "light" | "dark") {
		colorMode.preference = mode
	}

	const profileLinks = [
		{
			id: "LinkedIn",
			href: "https://www.linkedin.com/in/moritz-toppm%C3%B6ller-2a66a7200/",
			icon: "simple-icons:linkedin",
		},
		{
			id: "Instagram",
			href: "https://www.instagram.com/moritz.topp/",
			icon: "simple-icons:instagram",
		},
		{
			id: "ORCID",
			href: "https://orcid.org/0009-0000-6056-7402",
			icon: "simple-icons:orcid",
		},
		{
			id: "ResearchGate",
			href: "https://www.researchgate.net/profile/Moritz-Toppmoeller",
			icon: "simple-icons:researchgate",
		},
		{
			id: "GitHub",
			href: "https://github.com/moritz-topp",
			icon: "simple-icons:github",
		},
		{
			id: "GitLab",
			href: "https://gitlab.ub.uni-bielefeld.de/moritz.toppmoeller",
			icon: "simple-icons:gitlab",
		},
		{
			id: "Uni Bielefeld (Profil)",
			href: "https://ekvv.uni-bielefeld.de/pers_publ/publ/PersonDetail.jsp?personId=185865553",
			icon: "lucide:graduation-cap",
		},
	]
</script>
