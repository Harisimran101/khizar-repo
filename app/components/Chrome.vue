<template>
	<div
		class="pointer-events-none fixed inset-0 z-20 flex flex-col justify-between p-(--margin) pt-safe-20 pb-safe-20 transition-opacity s:pt-safe-40 s:pb-safe-40"
		:class="{ 'opacity-0': !shown }"
	>
		<header data-corner="top" class="h-px" aria-hidden="true" />

		<footer data-corner="bottom" class="h-px" aria-hidden="true" />
	</div>
</template>

<script setup lang="ts">
defineProps<{
	how?: () => void
	shown?: boolean
}>()
</script>
