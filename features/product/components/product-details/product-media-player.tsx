"use client"

import { Video as VideoIcon } from "lucide-react"
import { MediaVideo } from "@/components/media"
import { getProductVideoEmbed } from "../../utils/product-video.utils"

interface Props {
  url: string
  title: string
  thumbnail?: boolean
}

export function ProductMediaPlayer({ url, title, thumbnail = false }: Props) {
  const media = getProductVideoEmbed(url)

  if (!media) {
    return <MediaVideo title={title} />
  }

  if (thumbnail) {
    if (media.kind === "video") {
      return <MediaVideo src={media.src} title={title} thumbnail />
    }

    return (
      <div className="flex size-full flex-col items-center justify-center gap-1 bg-neutral-950 text-white">
        <VideoIcon className="size-5" />
        <span className="text-[9px] font-medium">{media.provider}</span>
      </div>
    )
  }

  if (media.kind === "video") {
    return (
      <MediaVideo src={media.src} title={title} autoPlay muted loop controls />
    )
  }

  return <MediaVideo src={media.src} title={title} embed />
}
