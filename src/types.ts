/** An image in the design. Until a real file exists, `label` captions a placeholder box. */
export interface ImageRef {
  label: string
  src?: string
  /** Intrinsic pixels. Set these wherever the layout has no height of its own —
      they are what reserves the box before the file arrives. */
  width?: number
  height?: number
  /** Offer this `.mp4` with sound. Everything else stays a silent loop. */
  sound?: boolean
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
  image: ImageRef
  /** Set when `image` is a brand logo: gives it a backdrop and insets the mark. */
  logoBackground?: string
  /** Nudges one mark against the shared cap when its artwork sits odd, 1 = default. */
  logoScale?: number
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
  /** Crop shape of the card, e.g. '4 / 5'. Deliberately mixed across projects:
      it reserves the card's height before the image loads and staggers the
      masonry columns, so the grid packs like a pinboard rather than a table. */
  coverRatio: string
  /** Card preview on the projects grid; the overlay shows the deck instead. */
  cover: ImageRef
  /** Swapped in over `cover` on hover. */
  coverHover: ImageRef
  /** Intro copy, one entry per paragraph, opening the overlay ahead of the deck. */
  about?: string[]
  /** The deck, in reading order. */
  slots: ImageRef[]
}

/** A single slide pulled out of a project into the highlights library below the grid. */
export interface Highlight extends ImageRef {
  /** Slug of the project this came from; clicking opens it. Marketing pieces
      have no case behind them and leave this unset — those tiles are inert. */
  slug?: string
  /** Crop shape, e.g. '3 / 4' — mixed on purpose so the columns end ragged. */
  ratio: string
  /** What the piece was, shown on hover. Only for tiles with no case to open. */
  note?: string
}

export interface SkillCategory {
  label: string
  color: string
  skills: string[]
}
