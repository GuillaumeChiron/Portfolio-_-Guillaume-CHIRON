<script setup lang="ts">
import { profile } from '@/data/portfolio'
import ArrowIcon from './ui/ArrowIcon.vue'
import NewTabHint from './ui/NewTabHint.vue'

const year = new Date().getFullYear()
</script>

<template>
  <footer class="border-t border-line-soft">
    <div
      class="container-page flex flex-wrap items-center justify-between gap-3 py-7 font-mono text-[13px] text-faint"
    >
      <span>© {{ year }} {{ profile.name }}</span>
      <span>
        Site réalisé avec Vue.js · TypeScript · Tailwind CSS ·
        <a
          :href="profile.sourceCode"
          target="_blank"
          rel="noopener"
          class="inline-flex items-center gap-1"
        >
          Code source<NewTabHint /> <ArrowIcon />
        </a>
      </span>
    </div>
  </footer>
</template>
