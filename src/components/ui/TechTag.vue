<script setup lang="ts">
withDefaults(defineProps<{ size?: 'sm' | 'md' }>(), { size: 'sm' })
</script>

<template>
  <span
    class="rounded bg-chip font-mono text-soft"
    :class="size === 'md' ? 'px-3 py-1.5 text-[13px]' : 'px-2.5 py-1 text-xs'"
  >
    <slot />
  </span>
</template>
