export interface NavLink {
  label: string
  href: string
  active?: boolean
}

export interface Pill {
  /** Label shown inside the outlined tag. */
  label: string
  /** Horizontal nudge in px on desktop to scatter the tags. */
  offset?: number
  /** Marks placeholder facts to confirm with Daria later. */
  placeholder?: boolean
}

export interface Contact {
  label: string
  href: string
}

export interface GalleryItem {
  /** Optional image; falls back to a placeholder box until a real photo is added. */
  src?: string
  alt?: string
  /** Absolute position inside the intro (px), anchored to top / right edge. */
  top: number
  right: number
  width: number
  height: number
}

export interface Profile {
  name: string
  nav: NavLink[]
  intro: string[]
  portrait: { src: string; alt: string }
  introGallery: GalleryItem[]
  whatIDo: string[]
  howIWork: string[]
  pills: Pill[]
  contacts: Contact[]
}
