<script setup lang="ts">
import NewTabHint from './NewTabHint.vue'

/**
 * Lien stylé en bouton. variant="primary" = bordure verte.
 * download="nom.pdf" force le téléchargement du fichier (au lieu de l'ouvrir).
 */
withDefaults(
  defineProps<{
    href: string
    variant?: 'primary' | 'secondary'
    external?: boolean
    download?: string
  }>(),
  { variant: 'primary', external: false, download: undefined },
)
</script>

<template>
  <a
    :href="href"
    :target="external ? '_blank' : undefined"
    :rel="external ? 'noopener' : undefined"
    :download="download"
    class="inline-flex min-h-12 items-center gap-2.5 rounded-md border px-5.5 text-[15px] font-semibold text-text"
    :class="
      variant === 'primary'
        ? 'border-accent bg-accent-bg hover:bg-accent/15'
        : 'border-line-strong hover:border-muted'
    "
  >
    <slot />
    <NewTabHint v-if="external" />
  </a>
</template>
