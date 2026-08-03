/** An image in the design. Until a real file exists, `label` captions a placeholder box. */
export interface ImageRef {
  label: string
  src?: string
}

/** A hero hover-reveal tile. Geometry lives in Hero.module.css; only content is data. */
export interface HeroTile {
  label: string
  src?: string
}

export interface PersonalChip {
  label: string
  /** Hand-tuned offsets that scatter the chips into a confetti cluster. */
  marginTop: number
  marginLeft: number
}

export interface Contact {
  label: string
  href: string
  hoverBg: string
  /** Only the email chip changes text colour on hover. */
  hoverFg?: string
  download?: boolean
}

export interface Profile {
  name: string
  intro: string
  portrait: ImageRef
  heroTiles: HeroTile[]
  /** Two side-by-side columns under the "What I Actually Do" label. */
  whatIDo: [string[], string[]]
  howIWork: string[]
  personal: PersonalChip[]
  contacts: Contact[]
  phone: { label: string; href: string }
}

export interface WorkPlace {
  name: string
  href: string
  blurb: string
  /** Shown at rest. */
  image: ImageRef
  /** Swapped in on hover. */
  hoverImage: ImageRef
  /** Set when `image` is a brand logo: gives it a backdrop and insets the mark. */
  logoBackground?: string
}

export interface ProjectTag {
  label: string
  hoverBg: string
}

export interface Project {
  slug: string
  /** Single-line form, used by the detail overlay. */
  title: string
  /** Two-line form, used by the featured card. */
  titleLines: [string, string]
  tags: ProjectTag[]
  cover: ImageRef
  slots: ImageRef[]
}

export interface MosaicItem extends ImageRef {
  height: number
}

export interface SkillCategory {
  label: string
  color: string
  skills: string[]
}
