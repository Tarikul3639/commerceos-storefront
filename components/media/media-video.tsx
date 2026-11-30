"use client"

import { Video as VideoIcon } from "lucide-react"
import { cn } from "@/lib/utils"

interface Props {
  src?: string | null
  title: string
  embed?: boolean
  thumbnail?: boolean
  controls?: boolean
  autoPlay?: boolean
  muted?: boolean
  loop?: boolean
  poster?: string
  className?: string
}

export function MediaVideo({
  src,
  title,
  embed = false,
  thumbnail = false,
  controls = true,
  autoPlay = false,
  muted = false,
  loop = false,
  poster,
  className,
}: Props) {
  if (!src)
    return (
      <div
        className={cn(
          "flex size-full items-center justify-center bg-muted text-muted-foreground",
          className
        )}
      >
        <VideoIcon className="size-8" />
      </div>
    )

  if (embed) {
    return (
      <iframe
        src={src}
        title={title}
        loading="lazy"
        allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
        className={cn("size-full border-0", className)}
      />
    )
  }

  return (
    <video
      src={src}
      title={title}
      poster={poster}
      controls={!thumbnail && controls}
      autoPlay={!thumbnail && autoPlay}
      muted={muted || thumbnail}
      loop={loop}
      playsInline
      preload={thumbnail ? "metadata" : "auto"}
      className={cn(
        "size-full object-contain",
        thumbnail && "object-cover",
        className
      )}
    />
  )
}
