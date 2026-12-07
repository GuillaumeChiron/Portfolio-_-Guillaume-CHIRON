<script setup lang="ts">
import { otherProjects, personalProjects } from '@/data/portfolio'
import SectionTitle from './ui/SectionTitle.vue'
import TechTag from './ui/TechTag.vue'
import ArrowIcon from './ui/ArrowIcon.vue'
import NewTabHint from './ui/NewTabHint.vue'

const index = (i: number) => String(i + 1).padStart(2, '0')
</script>

<template>
  <section id="projets" class="container-page flex flex-col gap-8 pt-12 pb-18">
    <div class="border-t border-line pt-8">
      <SectionTitle>Projets personnels</SectionTitle>
    </div>
    <div class="grid grid-cols-[repeat(auto-fit,minmax(min(340px,100%),1fr))] gap-5">
      <article
        v-for="(project, i) in personalProjects"
        :key="project.name"
        class="flex flex-col gap-4 rounded-xl border border-line bg-surface p-6 sm:p-8"
      >
        <p class="font-mono text-[13px] text-faint">
          <span class="text-accent">{{ index(i) }}</span> · {{ project.kind }}
        </p>
        <h3 class="text-[28px] font-bold tracking-tight">{{ project.name }}</h3>
        <p class="leading-relaxed text-muted">{{ project.description }}</p>
        <p class="text-sm leading-relaxed text-soft">{{ project.highlights.join(' · ') }}</p>
        <div class="mt-auto flex flex-wrap gap-2 pt-2">
          <TechTag v-for="tag in project.tags" :key="tag">{{ tag }}</TechTag>
        </div>
        <a
          :href="project.repo"
          target="_blank"
          rel="noopener"
          class="inline-flex min-h-11 items-center gap-2 self-start font-mono text-sm"
        >
          Voir le code<NewTabHint /> <ArrowIcon />
        </a>
      </article>
    </div>

    <!-- Sous-partie de « Projets personnels » : mt-16 + gap-8 = 96px, comme avant la fusion -->
    <div class="mt-16 flex flex-col gap-4">
      <h3 class="mb-2 text-2xl font-bold tracking-tight">Autres projets</h3>
      <ul class="flex flex-col border-b border-line">
        <li v-for="project in otherProjects" :key="project.name">
          <a
            :href="project.repo"
            target="_blank"
            rel="noopener"
            class="flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-line px-1 py-5 text-text hover:bg-surface"
          >
            <span class="flex-[0_0_180px] text-[17px] font-bold">{{ project.name }}</span>
            <span class="flex-[1_1_280px] text-[15px] leading-normal text-muted">
              {{ project.description }}
            </span>
            <span class="font-mono text-[13px] text-faint">{{ project.stack.join(' · ') }}</span>
            <NewTabHint />
            <ArrowIcon />
          </a>
        </li>
      </ul>
    </div>
  </section>
</template>
