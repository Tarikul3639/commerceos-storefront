export type ProductVideoProvider = "YOUTUBE" | "FACEBOOK" | "TIKTOK" | "DIRECT"

export interface ProductVideoEmbed {
  provider: ProductVideoProvider
  kind: "iframe" | "video"
  src: string
}

const YOUTUBE_HOSTS = new Set([
  "youtube.com",
  "www.youtube.com",
  "m.youtube.com",
  "youtu.be",
  "youtube-nocookie.com",
  "www.youtube-nocookie.com",
])
const FACEBOOK_HOSTS = new Set([
  "facebook.com",
  "www.facebook.com",
  "m.facebook.com",
  "fb.watch",
])
const TIKTOK_HOSTS = new Set(["tiktok.com", "www.tiktok.com"])

function getYouTubeId(url: URL): string | null {
  if (url.hostname === "youtu.be")
    return url.pathname.split("/").filter(Boolean)[0] ?? null
  if (url.pathname === "/watch") return url.searchParams.get("v")
  const match = url.pathname.match(/^\/(?:shorts|live|embed)\/([^/?]+)/)
  return match?.[1] ?? null
}

function getTikTokId(url: URL): string | null {
  return url.pathname.match(/^\/@[^/]+\/video\/(\d+)/)?.[1] ?? null
}

/**
 * Converts a public provider permalink into its official player URL.
 * Only known provider hosts are embedded; arbitrary iframe URLs are rejected.
 */
export function getProductVideoEmbed(value: string): ProductVideoEmbed | null {
  try {
    const url = new URL(value)
    if (url.protocol !== "https:") return null
    const host = url.hostname.toLowerCase()

    if (YOUTUBE_HOSTS.has(host)) {
      const id = getYouTubeId(url)
      return id
        ? {
            provider: "YOUTUBE",
            kind: "iframe",
            src: `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}`,
          }
        : null
    }

    if (FACEBOOK_HOSTS.has(host)) {
      const isVideo =
        /\/(videos|watch|reel|reels)\//.test(url.pathname) ||
        (host === "fb.watch" && url.pathname.length > 1) ||
        url.pathname.startsWith("/share/v/") ||
        url.pathname.startsWith("/share/r/")
      return isVideo
        ? {
            provider: "FACEBOOK",
            kind: "iframe",
            src: `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(value)}&show_text=false&width=1280`,
          }
        : null
    }

    if (TIKTOK_HOSTS.has(host)) {
      const id = getTikTokId(url)
      return id
        ? {
            provider: "TIKTOK",
            kind: "iframe",
            src: `https://www.tiktok.com/player/v1/${encodeURIComponent(id)}`,
          }
        : null
    }

    if (/\.(mp4|webm)$/i.test(url.pathname)) {
      return { provider: "DIRECT", kind: "video", src: value }
    }

    // Legacy records may contain a previously saved YouTube embed URL.
    return null
  } catch {
    return null
  }
}
