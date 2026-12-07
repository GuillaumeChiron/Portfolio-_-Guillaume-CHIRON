<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, useTemplateRef } from 'vue'
import { navLinks, profile } from '@/data/portfolio'
import NewTabHint from './ui/NewTabHint.vue'

const isOpen = ref(false)
const toggleButton = useTemplateRef<HTMLButtonElement>('toggle')

function close() {
  isOpen.value = false
}

// Échap ferme le menu et rend le focus au bouton
function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape' && isOpen.value) {
    close()
    toggleButton.value?.focus()
  }
}

// Si la fenêtre repasse en taille desktop, le menu mobile n'a plus lieu d'être
let desktopQuery: MediaQueryList | undefined
function onBreakpointChange(event: MediaQueryListEvent) {
  if (event.matches) close()
}

onMounted(() => {
  document.addEventListener('keydown', onKeydown)
  desktopQuery = window.matchMedia('(min-width: 64rem)') // = breakpoint lg de Tailwind
  desktopQuery.addEventListener('change', onBreakpointChange)
})

onBeforeUnmount(() => {
  document.removeEventListener('keydown', onKeydown)
  desktopQuery?.removeEventListener('change', onBreakpointChange)
})
</script>

<template>
  <header class="border-b border-line-soft">
    <nav aria-label="Navigation principale" class="container-page font-mono text-sm">
      <div class="flex items-center justify-between gap-4 py-5">
        <a href="#accueil" class="text-base font-bold text-text">
          guillaume<span class="text-accent">.chiron</span>_
        </a>

        <div class="flex items-center gap-3 lg:gap-7">
          <!-- Liens desktop -->
          <ul class="hidden items-center gap-x-7 lg:flex">
            <li v-for="link in navLinks" :key="link.href">
              <a :href="link.href" class="text-muted">{{ link.label }}</a>
            </li>
          </ul>

          <a
            :href="profile.cv"
            target="_blank"
            rel="noopener"
            class="hidden min-h-11 items-center rounded-md border border-accent bg-accent-bg px-4 text-text sm:inline-flex"
          >
            CV.pdf<NewTabHint />
          </a>

          <!-- Bouton burger (mobile / tablette) -->
          <button
            ref="toggle"
            type="button"
            class="inline-flex size-11 items-center justify-center rounded-md border border-line-strong text-text transition-colors hover:border-muted lg:hidden"
            :aria-expanded="isOpen"
            aria-controls="menu-mobile"
            @click="isOpen = !isOpen"
          >
            <span class="sr-only">Menu de navigation</span>
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              aria-hidden="true"
            >
              <template v-if="isOpen">
                <path d="M6 6l12 12" />
                <path d="M18 6 6 18" />
              </template>
              <template v-else>
                <path d="M4 7h16" />
                <path d="M4 12h16" />
                <path d="M4 17h16" />
              </template>
            </svg>
          </button>
        </div>
      </div>

      <!-- Panneau mobile -->
      <ul
        v-show="isOpen"
        id="menu-mobile"
        class="flex flex-col border-t border-line pt-2 pb-4 lg:hidden"
      >
        <li v-for="link in navLinks" :key="link.href">
          <a :href="link.href" class="flex min-h-12 items-center text-muted" @click="close">
            {{ link.label }}
          </a>
        </li>
        <li class="sm:hidden">
          <a
            :href="profile.cv"
            target="_blank"
            rel="noopener"
            class="flex min-h-12 items-center text-accent"
            @click="close"
          >
            CV.pdf<NewTabHint />
          </a>
        </li>
      </ul>
    </nav>
  </header>
</template>
