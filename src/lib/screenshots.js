import placeholder from '../assets/projects/placeholder.svg'

// Screenshots written by `npm run sync` (src/assets/live/<slug>.webp).
const shots = import.meta.glob('../assets/live/*.webp', { eager: true, import: 'default' })

export function screenshotFor(project) {
  const src = project.image || shots[`../assets/live/${project.slug}.webp`]
  return src
    ? {
        src,
        alt: project.imageAlt || `Screenshot of the ${project.title} website`,
        isPlaceholder: false,
      }
    : {
        src: placeholder,
        alt: `Placeholder for the ${project.title} screenshot`,
        isPlaceholder: true,
      }
}

export const hostOf = (url) => {
  try {
    return new URL(url).host
  } catch {
    return ''
  }
}
