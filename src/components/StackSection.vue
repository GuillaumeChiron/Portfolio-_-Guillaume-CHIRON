<script setup lang="ts">
import { stack } from '@/data/portfolio'
import SectionTitle from './ui/SectionTitle.vue'
import TechTag from './ui/TechTag.vue'
</script>

<template>
  <section id="stack" class="container-page flex flex-col gap-5 pb-18">
    <SectionTitle>Stack technique</SectionTitle>
    <div
      class="grid grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-px overflow-hidden rounded-xl border border-line bg-line"
    >
      <div v-for="group in stack" :key="group.name" class="flex flex-col gap-3.5 bg-surface p-6">
        <span class="font-mono text-[13px] text-faint">{{ group.name }}</span>
        <div class="flex flex-wrap gap-2">
          <TechTag v-for="item in group.items" :key="item" size="md">{{ item }}</TechTag>
        </div>
      </div>
    </div>
  </section>
</template>
