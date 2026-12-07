<script setup lang="ts">
import { profile } from '@/data/portfolio'

const year = new Date().getFullYear()
</script>

<template>
  <footer class="border-t border-line-soft">
    <div
      class="container-page flex flex-wrap justify-between gap-3 py-7 font-mono text-[13px] text-faint"
    >
      <span>© {{ year }} {{ profile.name }}</span>
      <span>Site réalisé avec Vue.js · TypeScript · Tailwind CSS</span>
    </div>
  </footer>
</template>
