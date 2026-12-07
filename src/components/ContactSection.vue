<script setup lang="ts">
import { onBeforeUnmount, ref } from 'vue'
import { profile, socials } from '@/data/portfolio'
import BaseButton from './ui/BaseButton.vue'
import DownloadIcon from './ui/DownloadIcon.vue'
import MailIcon from './ui/MailIcon.vue'
import CopyIcon from './ui/CopyIcon.vue'
import CheckIcon from './ui/CheckIcon.vue'

// Copie de l'adresse e-mail (utile si le visiteur n'a pas de logiciel de messagerie)
const copyState = ref<'idle' | 'copied' | 'error'>('idle')
let resetTimer: ReturnType<typeof setTimeout> | undefined

async function copyEmail() {
  try {
    await navigator.clipboard.writeText(profile.email)
    copyState.value = 'copied'
  } catch {
    // Presse-papier indisponible : l'adresse reste affichée et sélectionnable
    copyState.value = 'error'
  }
  clearTimeout(resetTimer)
  resetTimer = setTimeout(() => (copyState.value = 'idle'), 2000)
}

onBeforeUnmount(() => clearTimeout(resetTimer))

// Infobulle au survol (le bouton n'a qu'une icône)
const copyTitle = {
  idle: "Copier l'adresse e-mail",
  copied: 'Adresse copiée',
  error: 'Copie impossible',
}
</script>

<template>
  <section id="contact" class="container-page pt-12 pb-24">
    <div
      class="flex flex-wrap items-end justify-between gap-8 rounded-2xl border border-line bg-surface p-[clamp(32px,6vw,72px)]"
    >
      <div class="flex min-w-0 flex-[1_1_520px] flex-col gap-4">
        <p class="font-semibold text-accent">Contact</p>
        <h2 class="text-[clamp(32px,4.5vw,52px)] leading-[1.1] font-bold tracking-tight">
          Un poste ou une mission ?<br />Parlons-en.
        </h2>
        <p class="text-[17px] leading-relaxed text-muted">
          Recruteur ou client, je réponds rapidement.
        </p>
        <div class="flex flex-wrap items-center gap-3">
          <!-- select-all : un clic sélectionne toute l'adresse -->
          <span class="font-mono text-[15px] break-all text-soft select-all">
            {{ profile.email }}
          </span>
          <button
            type="button"
            :title="copyTitle[copyState]"
            class="inline-flex size-11 items-center justify-center rounded-md transition-colors hover:bg-chip"
            @click="copyEmail"
          >
            <span class="sr-only">Copier l'adresse e-mail</span>
            <CheckIcon v-if="copyState === 'copied'" />
            <svg
              v-else-if="copyState === 'error'"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              aria-hidden="true"
              class="flex-none text-faint"
            >
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
            <CopyIcon v-else />
          </button>
          <!-- Annonce le résultat aux lecteurs d'écran -->
          <span role="status" class="sr-only">
            {{ copyState === 'copied' ? 'Adresse e-mail copiée' : '' }}
          </span>
        </div>
      </div>
      <div class="flex flex-wrap gap-3">
        <BaseButton :href="`mailto:${profile.email}`">
          <MailIcon />
          M'écrire
        </BaseButton>
        <BaseButton :href="profile.cv" download="Guillaume-Chiron-CV.pdf">
          <DownloadIcon />
          Télécharger mon CV
        </BaseButton>
        <BaseButton
          v-for="social in socials"
          :key="social.label"
          :href="social.href"
          variant="secondary"
          external
        >
          {{ social.label }}
        </BaseButton>
      </div>
    </div>
  </section>
</template>
