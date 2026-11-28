<template>
	<div class="space-y-5 md:space-y-6">
		<div class="space-y-4 text-justify text-base md:space-y-6">
			<p>{{ t("system.description.part1") }}</p>
			<p>{{ t("system.description.part2") }}</p>
			<p>{{ t("system.description.part3") }}</p>
		</div>

		<SectionCard v-bind="content.education" />
		<SectionCard v-bind="content.experience" />
		<SectionCard v-bind="content.publications" />

		<div class="grid gap-4 md:grid-cols-2 md:gap-6">
			<SectionCard v-bind="content.languages" />
			<SectionCard v-bind="content.interests" />
		</div>
	</div>
</template>

<script setup lang="ts">
	const { t } = useI18n()

	useSeoMeta({
		titleTemplate: computed(() => t("system.title")),
	})

	const content = {
		education: {
			title: t("education.title"),
			icon: "i-lucide-graduation-cap",
			itemIcon: "i-lucide-book-marked",
			items: [
				{
					id: "masters",
					text: t("education.items.masters.text"),
					subline: t("education.items.masters.subline"),
				},
				{
					id: "bachelor",
					text: t("education.items.bachelor.text"),
					subline: t("education.items.bachelor.subline"),
				},
			],
		},
		experience: {
			title: t("experience.title"),
			icon: "i-lucide-briefcase",
			itemIcon: "i-lucide-boxes",
			items: [
				{
					id: "temi",
					text: t("experience.items.temi.text"),
					subline: t("experience.items.temi.subline"),
				},
				{
					id: "hiwi",
					text: t("experience.items.hiwi.text"),
					subline: t("experience.items.hiwi.subline"),
				},
				{
					id: "freelance",
					text: t("experience.items.freelance.text"),
					subline: t("experience.items.freelance.subline"),
				},
				{
					id: "bits",
					text: t("experience.items.bits.text"),
					subline: t("experience.items.bits.subline"),
				},
			],
		},
		publications: {
			title: t("publications.title"),
			icon: "i-lucide-book-open",
			itemIcon: "i-lucide-file-text",
			items: [
				{
					id: "bmc2026-gravity",
					text: t("publications.papers.bmc2026-gravity.title"),
					subline: t("publications.papers.bmc2026-gravity.subline"),
					href: "https://doi.org/10.1186/s13104-026-08032-w",
				},
				{
					id: "icimth2026-robot",
					text: t("publications.papers.icimth2026-robot.title"),
					subline: t("publications.papers.icimth2026-robot.subline"),
					href: "https://doi.org/10.3233/SHTI260827",
				},
				{
					id: "icimth2026-ehds-scg",
					text: t("publications.papers.icimth2026-ehds-scg.title"),
					subline: t("publications.papers.icimth2026-ehds-scg.subline"),
					href: "https://doi.org/10.3233/SHTI260828",
				},
				{
					id: "bachelor-thesis",
					text: t("publications.papers.bachelor-thesis.title"),
					subline: t("publications.papers.bachelor-thesis.subline"),
					href: "https://doi.org/10.4119/unibi/3002766",
				},
			],
		},
		languages: {
			title: t("languages.title"),
			icon: "i-lucide-languages",
			itemIcon: "i-lucide-bookmark",
			items: [
				{
					id: "de",
					text: t("languages.items.de.text"),
					subline: t("languages.items.de.subline"),
				},
				{
					id: "en",
					text: t("languages.items.en.text"),
					subline: t("languages.items.en.subline"),
				},
			],
		},
		interests: {
			title: t("interests.title"),
			icon: "i-lucide-compass",
			itemIcon: "i-lucide-sparkle",
			items: [
				{
					id: "digitalMedicine",
					text: t("interests.items.digitalMedicine"),
				},
				{
					id: "medicalInformatics",
					text: t("interests.items.medicalInformatics"),
				},
				{
					id: "webDev",
					text: t("interests.items.webDev"),
				},
			],
		},
	}
</script>
