<script setup lang="ts">
import { codeWindow } from '@/data/portfolio'

/** Un morceau de ligne, avec sa couleur de coloration syntaxique */
interface Token {
  text: string
  class?: string
}

const INDENT = '    '

const quoted = (text: string): Token => ({ text: `"${text}"`, class: 'text-string' })

/** Valeur Python : "texte" ou ["a", "b"] */
function valueTokens(value: string | string[]): Token[] {
  if (!Array.isArray(value)) return [quoted(value)]
  return [
    { text: '[' },
    ...value.flatMap((item, i) => (i === 0 ? [quoted(item)] : [{ text: ', ' }, quoted(item)])),
    { text: ']' },
  ]
}

const lines: Token[][] = [
  [{ text: 'class', class: 'text-accent' }, { text: ` ${codeWindow.className}:` }],
  ...codeWindow.fields.map((field) => [
    { text: `${INDENT}${field.key} = ` },
    ...valueTokens(field.value),
  ]),
  [], // ligne vide
  [{ text: `# ${codeWindow.comment}`, class: 'text-faint' }],
]
</script>

<template>
  <!-- Décoratif : masqué aux lecteurs d'écran, ces infos sont déjà lues dans le hero -->
  <div
    aria-hidden="true"
    class="min-w-0 flex-[1_1_420px] overflow-hidden rounded-[10px] border border-line bg-surface"
  >
    <div class="flex items-center gap-2 border-b border-line px-4 py-3.5">
      <span v-for="i in 3" :key="i" class="size-2.5 rounded-full bg-line-strong" />
      <span class="ml-3 font-mono text-xs text-faint">{{ codeWindow.filename }}</span>
    </div>
    <!-- Chaque ligne est un bloc : aucun espace du template ne s'affiche dans le <pre> -->
    <!-- prettier-ignore -->
    <pre class="overflow-x-auto p-6 font-mono text-sm leading-[1.8] text-soft"><code><span v-for="(line, i) in lines" :key="i" class="block min-h-[1lh]"><span v-for="(token, j) in line" :key="j" :class="token.class">{{ token.text }}</span></span></code></pre>
  </div>
</template>
