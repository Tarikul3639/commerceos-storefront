"use client"

import Image from "next/image"
import Link from "next/link"

import { useIsMobile } from "@/hooks/use-mobile"
import type { BannerSlideData } from "../types/banner.types"

type BannerSlideProps = {
  slide: BannerSlideData
  priority?: boolean
}

/** Renders an image, YouTube embed, or uploaded video in a campaign slide. */
export function BannerSlide({ slide, priority = false }: BannerSlideProps) {
  const isMobile = useIsMobile()

  if (slide.mediaType === "VIDEO" && slide.videoUrl) {
    return (
      <div className="relative aspect-16/11 w-full overflow-hidden rounded bg-black md:aspect-2/1 lg:aspect-32/9">
        <BannerVideo
          url={slide.videoUrl}
          title={slide.link || "Featured campaign video"}
        />
        {slide.link && (
          <Link
            href={slide.link}
            aria-label="Open featured campaign"
            target={slide.openInNewTab ? "_blank" : undefined}
            rel={slide.openInNewTab ? "noopener noreferrer" : undefined}
            className="absolute inset-x-0 bottom-0 z-10 bg-black/45 px-4 py-2 text-sm text-white hover:bg-black/60"
          >
            View campaign
          </Link>
        )}
      </div>
    )
  }

  const src =
    isMobile && slide.mobileImageUrl ? slide.mobileImageUrl : slide.imageUrl
  if (!src) return null

  const image = (
    <Image
      key={src}
      src={src}
      alt={slide.link || "Featured campaign"}
      fill
      priority={priority}
      loading={priority ? "eager" : "lazy"}
      sizes="(min-width: 1280px) 1216px, 100vw"
      draggable={false}
      className="object-cover object-center select-none"
    />
  )

  return (
    <div className="relative aspect-16/11 w-full overflow-hidden rounded bg-muted md:aspect-2/1 lg:aspect-32/9">
      {slide.link ? (
        <Link
          href={slide.link}
          aria-label="Open featured campaign"
          className="absolute inset-0 block focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
          target={slide.openInNewTab ? "_blank" : undefined}
          rel={slide.openInNewTab ? "noopener noreferrer" : undefined}
        >
          {image}
        </Link>
      ) : (
        image
      )}
    </div>
  )
}

function BannerVideo({ url, title }: { url: string; title: string }) {
  const embedUrl = getYouTubeEmbedUrl(url)
  if (embedUrl) {
    return (
      <iframe
        src={embedUrl}
        title={title}
        className="size-full"
        allow="autoplay; encrypted-media; picture-in-picture"
        allowFullScreen
        loading="lazy"
        referrerPolicy="strict-origin-when-cross-origin"
      />
    )
  }

  return (
    <video
      src={url}
      autoPlay
      muted
      loop
      playsInline
      controls
      preload="metadata"
      className="size-full object-contain"
    />
  )
}

/** Supports standard YouTube watch, share, Shorts, live, and embed URLs. */
function getYouTubeEmbedUrl(url: string): string | null {
  try {
    const parsed = new URL(url)
    let id: string | null = null

    if (parsed.hostname === "youtu.be") {
      id = parsed.pathname.split("/").filter(Boolean)[0] ?? null
    } else if (
      [
        "youtube.com",
        "www.youtube.com",
        "m.youtube.com",
        "youtube-nocookie.com",
        "www.youtube-nocookie.com",
      ].includes(parsed.hostname)
    ) {
      if (parsed.pathname === "/watch") id = parsed.searchParams.get("v")
      else if (/^\/(embed|shorts|live)\//.test(parsed.pathname)) {
        id = parsed.pathname.split("/")[2] ?? null
      }
    }

    return id && /^[a-zA-Z0-9_-]{11}$/.test(id)
      ? `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&mute=1&loop=1&playlist=${id}&controls=1&rel=0`
      : null
  } catch {
    return null
  }
}
