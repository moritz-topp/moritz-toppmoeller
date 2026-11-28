<template>
	<section class="rounded-4xl border-2 border-default bg-default p-4 md:p-6">
		<header class="flex items-center gap-2 md:gap-3">
			<div class="flex size-10 items-center justify-center rounded-full bg-muted text-primary md:size-12">
				<UIcon :name="props.icon" class="size-[30px]" />
			</div>
			<h3 class="text-xl font-semibold md:text-2xl">
				{{ props.title }}
			</h3>
		</header>

		<ul class="mt-4 space-y-2 md:mt-6 md:space-y-3">
			<li
				v-for="item in props.items || []"
				:key="item.id"
				class="flex items-start gap-2 rounded-4xl border border-muted p-2 md:gap-3 md:p-3"
			>
				<UIcon
					v-if="item.icon || props.itemIcon"
					:name="item.icon || props.itemIcon"
					class="my-auto size-4 shrink-0 text-primary"
				/>
				<div class="flex flex-col gap-1">
					<NuxtLink
						v-if="item.href"
						:href="item.href"
						target="_blank"
						external
						class="leading-snug font-semibold transition hover:text-primary"
					>
						{{ item.text }}
					</NuxtLink>
					<p v-else>
						{{ item.text }}
					</p>
					<p v-if="item.subline" class="text-sm opacity-75">
						{{ item.subline }}
					</p>
				</div>
			</li>
		</ul>
	</section>
</template>

<script setup lang="ts">
	const props = defineProps<{
		title: string
		icon: string
		items?: {
			id: string
			text: string
			icon?: string
			href?: string
			subline?: string
		}[]
		itemIcon: string
	}>()
</script>
