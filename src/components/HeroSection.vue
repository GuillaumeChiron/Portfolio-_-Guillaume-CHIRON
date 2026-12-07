<script setup lang="ts">
import { profile } from '@/data/portfolio'
import BaseButton from './ui/BaseButton.vue'
import DownloadIcon from './ui/DownloadIcon.vue'
import CodeWindow from './CodeWindow.vue'
</script>

<template>
  <section
    id="accueil"
    class="container-page flex flex-wrap items-center gap-16 pt-20 pb-20 md:pt-28 md:pb-24"
  >
    <div class="flex min-w-0 flex-[1_1_520px] flex-col gap-6">
      <p class="inline-flex items-center gap-2.5 font-mono text-sm text-muted">
        <span class="size-2 rounded-full bg-accent" />
        {{ profile.availability }}
      </p>
      <h1 class="text-[clamp(44px,6vw,76px)] leading-[1.02] font-bold tracking-[-0.03em]">
        {{ profile.name }}
      </h1>
      <p class="font-mono text-lg text-soft">{{ profile.title }}</p>
      <p class="max-w-[560px] text-lg leading-relaxed text-muted">{{ profile.pitch }}</p>
      <div class="flex flex-wrap gap-3 pt-2">
        <BaseButton :href="profile.cv" download="Guillaume-Chiron-CV.pdf">
          <DownloadIcon />
          Télécharger mon CV
        </BaseButton>
        <BaseButton href="#contact" variant="secondary">Me contacter</BaseButton>
      </div>
    </div>
    <CodeWindow />
  </section>
</template>
