<script setup lang="ts">
withDefaults(defineProps<{ as?: 'h2' | 'h3' }>(), { as: 'h2' })
</script>

<template>
  <component
    :is="as"
    class="flex items-center gap-3.5 text-3xl font-bold leading-tight tracking-tight sm:text-4xl"
  >
    <span aria-hidden="true" class="h-[3px] w-7 flex-none rounded-sm bg-accent" />
    <slot />
  </component>
</template>
