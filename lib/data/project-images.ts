import type { GalleryImage, ImageKind, Project } from '@/lib/types'
import photoManifest from './project-photos.json'

/** Written by `npm run photos` (scripts/photos.mjs). Don't edit by hand. */
interface ProcessedItem {
  type?: 'video'
  src: string
  poster?: string
  caption?: string
  kind?: ImageKind
}
const processed = photoManifest as Record<string, ProcessedItem[]>

/**
 * Every photo and video of a project in display order.
 * Files processed with `npm run photos` win; otherwise `heroImage` + `gallery`
 * from lib/data/projects.ts are used.
 */
export function getProjectImages(project: Project): GalleryImage[] {
  const local = processed[project.slug]
  if (local?.length) {
    let photoN = 0, videoN = 0
    return local.map(p => {
      const isVideo = p.type === 'video'
      const label = p.caption ?? (isVideo ? `video ${++videoN}` : `photo ${++photoN}`)
      return {
        type: isVideo ? 'video' : 'image',
        src: p.src,
        poster: p.poster,
        alt: `${project.title}, ${label}`,
        caption: p.caption,
        kind: p.kind,
      }
    })
  }

  const cover = project.heroImage
    ? [{ src: project.heroImage, alt: project.heroImageAlt ?? project.title }]
    : []
  return [...cover, ...project.gallery]
}

/**
 * Still image for the home-page tile, "Next project" and link previews:
 * the first photo, or a video's poster frame if the project has no photos.
 */
export function getCoverImage(project: Project): GalleryImage | undefined {
  const items = getProjectImages(project)
  const photo = items.find(i => i.type !== 'video')
  if (photo) return photo
  const video = items.find(i => i.poster)
  return video && { src: video.poster!, alt: video.alt }
}
