<script setup lang="ts">
import { clientProjects } from '@/data/portfolio'
import SectionTitle from './ui/SectionTitle.vue'
import TechTag from './ui/TechTag.vue'
import ArrowIcon from './ui/ArrowIcon.vue'
import NewTabHint from './ui/NewTabHint.vue'
</script>

<template>
  <section id="clients" class="container-page flex flex-col gap-14 pt-12 pb-18">
    <div class="flex flex-wrap items-baseline justify-between gap-3 border-t border-line pt-6">
      <SectionTitle>Réalisations client</SectionTitle>
      <p class="text-[15px] text-muted">
        Sites et applications livrés pour des professionnels, en mission freelance.
      </p>
    </div>

    <article
      v-for="project in clientProjects"
      :key="project.name"
      class="flex flex-wrap-reverse items-center gap-12"
    >
      <div class="flex min-w-0 flex-[1_1_360px] flex-col gap-4.5">
        <p class="font-mono text-[13px] text-faint">{{ project.kind }}</p>
        <h3 class="text-3xl font-bold tracking-tight sm:text-4xl">{{ project.name }}</h3>
        <p class="text-[17px] leading-relaxed text-muted">{{ project.description }}</p>
        <p class="text-[15px] leading-loose text-soft">{{ project.features.join(' · ') }}</p>
        <div class="flex flex-wrap gap-2">
          <TechTag v-for="tag in project.tags" :key="tag">{{ tag }}</TechTag>
        </div>
        <a
          :href="project.url"
          target="_blank"
          rel="noopener"
          class="inline-flex min-h-11 items-center gap-2 self-start font-mono text-sm"
        >
          Voir le site en ligne<NewTabHint /> <ArrowIcon />
        </a>
      </div>

      <div class="relative min-w-0 flex-[1_1_620px] pb-12">
        <div class="mr-[12%] rounded-[14px] border border-line bg-surface p-3">
          <div class="flex items-center gap-1.5 px-1.5 pt-1 pb-3">
            <span v-for="i in 3" :key="i" class="size-[9px] rounded-full bg-line-strong" />
            <span class="ml-2.5 rounded bg-chip px-3 py-1 font-mono text-xs text-muted">
              {{ project.displayUrl }}
            </span>
          </div>
          <img
            :src="project.screenshots.desktop.src"
            :srcset="project.screenshots.desktop.srcset"
            sizes="(min-width: 1200px) 700px, 90vw"
            :alt="project.screenshots.desktop.alt"
            width="1600"
            height="1000"
            loading="lazy"
            class="block h-auto w-full rounded-md"
          />
        </div>
        <img
          :src="project.screenshots.mobile.src"
          :alt="project.screenshots.mobile.alt"
          width="400"
          height="866"
          loading="lazy"
          class="absolute right-0 bottom-0 h-auto w-[24%] max-w-[170px] rounded-[20px] border-6 border-bezel shadow-[0_24px_48px_rgba(0,0,0,0.5)]"
        />
      </div>
    </article>
  </section>
</template>
