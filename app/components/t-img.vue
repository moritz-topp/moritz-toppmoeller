<template>
	<!-- Art direction instead of srcset: the browser would pick the large variant on high density phones -->
	<picture v-if="src && mobileSrc" class="contents">
		<source :media="MOBILE_MEDIA" :srcset="mobileSrc" type="image/webp" :width="mobileWidth" :height="mobileHeight">
		<NuxtImg v-bind="mergeProps(imgProps, attrs)" ref="img" @load="loaded = true" />
	</picture>
	<NuxtImg v-else-if="src" v-bind="mergeProps(imgProps, attrs)" ref="img" @load="loaded = true" />
	<div
		v-else-if="fallbackIcon"
		v-bind="mergeProps({ class: 'flex items-center justify-center bg-elevated text-dimmed' }, attrs)"
		aria-hidden="true"
	>
		<UIcon :name="fallbackIcon" class="size-1/3 max-h-16 max-w-16" />
	</div>
</template>

<script setup lang="ts">
	import { mergeProps } from "vue"

	/** Subset of a CMS upload, so any media type with these fields fits */
	interface TImgMedia {
		url?: string | null
		width?: number | null
		height?: number | null
		alt?: string | null
	}

	defineOptions({ inheritAttrs: false })

	const props = withDefaults(defineProps<{
		/** Image from the CMS, with the dimensions of the original */
		image?: TImgMedia
		/** Local image in public/, instead of `image` */
		src?: string
		/**
		 * Largest width the image is displayed with. Only this one variant is generated, so the build stays fast
		 * with many images.
		 */
		width?: number
		/**
		 * Height at `width`, only needed for `src`: together they give the aspect ratio, so the browser reserves the
		 * space before the image has loaded. CMS images take it from the original.
		 */
		height?: number
		/**
		 * Width of a second, smaller variant for screens below the md breakpoint (768px), e.g. for large header images.
		 * Like `width`, this is one fixed variant.
		 */
		mobileWidth?: number
		/** Overrides the description from the CMS, empty for decorative images */
		alt?: string
		/** Images near the top of the page are loaded eagerly, with high priority and without preview */
		loading?: "lazy" | "eager"
		/** Show a blurred preview until a lazy image has loaded */
		placeholder?: boolean
		/** Icon shown in place of the image when none is set, empty for nothing */
		fallbackIcon?: string
	}>(), {
		image: undefined,
		src: undefined,
		width: undefined,
		height: undefined,
		mobileWidth: undefined,
		alt: undefined,
		loading: "lazy",
		placeholder: true,
		fallbackIcon: "lucide:image-off",
	})

	const PLACEHOLDER_WIDTH = 64
	const PLACEHOLDER_QUALITY = 50
	/** Same as the md breakpoint of Tailwind */
	const MOBILE_MEDIA = "(width < 48rem)"

	const $img = useImage()
	const img = useTemplateRef("img")
	const loaded = ref(false)

	/** Passed attributes without unset ones, which would otherwise override the defaults (e.g. `fetchpriority`) */
	const rawAttrs = useAttrs()
	const attrs = computed(() => Object.fromEntries(Object.entries(rawAttrs).filter(([, value]) => value !== undefined)))

	const src = computed(() => props.image?.url || props.src)

	/** Height divided by width: of the original for CMS images, of `width` and `height` for local ones */
	const ratio = computed(() => {
		const { width, height } = props.image?.width && props.image.height
			? props.image
			: props
		return width && height
			? height / width
			: undefined
	})

	/** Requested width, but never wider than the original */
	function limitWidth(requested: number | undefined) {
		const original = props.image?.width
		return original && requested
			? Math.min(requested, original)
			: requested ?? original ?? undefined
	}

	function heightFor(width: number | undefined) {
		return width && ratio.value
			? Math.round(width * ratio.value)
			: undefined
	}

	const width = computed(() => limitWidth(props.width))
	const height = computed(() => heightFor(width.value))
	const mobileWidth = computed(() => props.mobileWidth
		? limitWidth(props.mobileWidth)
		: undefined)
	const mobileHeight = computed(() => heightFor(mobileWidth.value))

	/** URL of the mobile variant, generated like the one of NuxtImg (and prerendered as well) */
	const mobileSrc = computed(() => src.value && mobileWidth.value
		? $img(src.value, {
			width: mobileWidth.value,
			height: mobileHeight.value,
			fit: "inside",
			format: "webp",
			quality: $img.options.quality,
		})
		: undefined)

	/**
	 * Tiny blurred preview with the aspect ratio of the original, shown as background until the image has loaded.
	 * (NuxtImg's own `placeholder` loads the full image as soon as it is mounted, which defeats lazy loading.)
	 */
	const backgroundPlaceholder = computed(() => {
		if (!props.placeholder || props.loading === "eager" || loaded.value || !src.value)
			return undefined
		const preview = $img(src.value, {
			width: PLACEHOLDER_WIDTH,
			height: heightFor(PLACEHOLDER_WIDTH),
			quality: PLACEHOLDER_QUALITY,
			blur: 3,
			format: "webp",
		})
		return { background: `url("${preview}") center / cover no-repeat` }
	})

	const imgProps = computed(() => ({
		src: src.value,
		width: width.value,
		height: height.value,
		fit: "inside",
		densities: "x1",
		format: "webp",
		alt: props.alt ?? props.image?.alt ?? "",
		loading: props.loading,
		fetchpriority: props.loading === "eager"
			? "high" as const
			: undefined,
		decoding: "async" as const,
		class: "t-img",
		style: backgroundPlaceholder.value,
	}))

	// A reused instance (e.g. in a carousel) shows the preview again for the next image
	watch(src, () => {
		loaded.value = false
	})

	// Images loaded before hydration fire no load event that Vue receives
	onMounted(() => {
		if (img.value?.imgEl?.complete)
			loaded.value = true
	})
</script>

<style>
	/* In a lower layer than the utilities, so classes like `object-contain` still win */
@layer components {
	.t-img {
		object-fit: cover;
	}
}
</style>
