export interface Link {
  label: string
  href: string
}

export interface StackGroup {
  name: string
  items: string[]
}

export interface ClientProject {
  name: string
  kind: string
  description: string
  features: string[]
  tags: string[]
  url: string
  displayUrl: string
  screenshots: {
    desktop: Screenshot
    mobile: Screenshot
  }
}

export interface Screenshot {
  src: string
  /** Variantes de taille, ex. "/images/x-800.webp 800w, /images/x-1600.webp 1600w" */
  srcset?: string
  alt: string
}

export interface PersonalProject {
  name: string
  kind: string
  description: string
  highlights: string[]
  tags: string[]
  repo: string
}

export interface SmallProject {
  name: string
  description: string
  stack: string[]
  repo: string
}

/** Une ligne de la classe Python affichée dans la fenêtre de code du hero */
export interface CodeField {
  key: string
  value: string | string[]
}

export interface Fact {
  label: string
  value: string
}
