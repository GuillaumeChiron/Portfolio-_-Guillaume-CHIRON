<script setup lang="ts">
import { about } from '@/data/portfolio'
</script>

<template>
  <section id="apropos" class="container-page pt-12 pb-18">
    <div class="flex max-w-[760px] flex-col gap-5">
      <p class="font-semibold text-accent">À propos</p>
      <h2 class="text-3xl font-bold tracking-tight sm:text-4xl">{{ about.title }}</h2>
      <p class="text-[17px] leading-[1.7] text-muted">{{ about.text }}</p>
      <dl class="mt-2 flex flex-wrap gap-x-10 gap-y-5 border-t border-line pt-5">
        <div v-for="fact in about.facts" :key="fact.label" class="flex flex-col gap-1">
          <dt class="font-mono text-xs text-faint">{{ fact.label }}</dt>
          <dd class="text-[15px] font-semibold text-text">{{ fact.value }}</dd>
        </div>
      </dl>
    </div>
  </section>
</template>
