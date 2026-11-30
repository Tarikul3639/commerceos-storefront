"use client"

import { useEffect, useState } from "react"
import { MediaImage } from "@/components/media"
import { ChevronLeft, ChevronRight } from "lucide-react"
import type { CarouselApi } from "@/components/ui/carousel"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel"
import type {
  StoreProductDetailResponse,
  ProductImage,
} from "@/features/product/types"
import { cn } from "@/lib/utils"
import { ProductMediaPlayer } from "./product-media-player"

function MediaPreview({
  media,
  name,
  viewerImages,
  viewerIndex,
}: {
  media: ProductImage
  name: string
  viewerImages: string[]
  viewerIndex: number
}) {
  if (media.mediaType === "IMAGE" && media.imageUrl) {
    return (
      <MediaImage
        src={media.imageUrl}
        alt={name}
        fill
        priority
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 50vw"
        className="object-cover"
        viewerImages={viewerImages}
        viewerIndex={viewerIndex}
      />
    )
  }

  if (media.videoUrl) {
    return <ProductMediaPlayer url={media.videoUrl} title={`${name} video`} />
  }

  return null
}

export function ProductMediaGallery({
  name,
  images,
}: {
  name: string
  images: StoreProductDetailResponse["images"]
}) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [mainApi, setMainApi] = useState<CarouselApi>()
  const [thumbnailApi, setThumbnailApi] = useState<CarouselApi>()

  useEffect(() => {
    if (!mainApi) return
    const onSelect = () => setActiveIndex(mainApi.selectedScrollSnap())
    onSelect()
    mainApi.on("select", onSelect)
    return () => {
      mainApi.off("select", onSelect)
    }
  }, [mainApi])

  useEffect(() => {
    if (thumbnailApi) thumbnailApi.scrollTo(Math.max(0, activeIndex - 2))
  }, [thumbnailApi, activeIndex])

  if (!images.length) {
    return (
      <div className="flex aspect-square items-center justify-center overflow-hidden rounded-xl border bg-muted">
        <span className="text-sm text-muted-foreground">
          No image available
        </span>
      </div>
    )
  }

  return (
    <div className="w-full space-y-4">
      <Carousel
        setApi={setMainApi}
        opts={{ loop: false }}
        className="w-full min-w-0"
      >
        <div className="relative w-full overflow-hidden">
          <CarouselContent>
            {images.map((media) => (
              <CarouselItem key={media.id} className="min-w-0 basis-full">
                <div className="relative aspect-square w-full overflow-hidden rounded-sm border bg-muted sm:rounded-md lg:rounded-lg">
                  <MediaPreview
                    media={media}
                    name={name}
                    viewerImages={images
                      .filter(
                        (item) => item.mediaType === "IMAGE" && item.imageUrl
                      )
                      .map((item) => item.imageUrl!)}
                    viewerIndex={images
                      .filter(
                        (item) => item.mediaType === "IMAGE" && item.imageUrl
                      )
                      .findIndex((item) => item.id === media.id)}
                  />
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          {images.length > 1 && (
            <div className="absolute right-3 bottom-3 z-10 flex items-center overflow-hidden rounded-lg bg-black/50 text-white">
              <button
                type="button"
                onClick={() => mainApi?.scrollPrev()}
                disabled={!mainApi?.canScrollPrev()}
                aria-label="Previous media"
                className="flex h-7 w-7 items-center justify-center"
              >
                <ChevronLeft
                  className={`size-3.5 ${!mainApi?.canScrollPrev() && "opacity-50"}`}
                />
              </button>
              <span className="px-2 text-[11px]">
                {activeIndex + 1} / {images.length}
              </span>
              <button
                type="button"
                onClick={() => mainApi?.scrollNext()}
                disabled={!mainApi?.canScrollNext()}
                aria-label="Next media"
                className="flex h-7 w-7 items-center justify-center"
              >
                <ChevronRight
                  className={`size-3.5 ${!mainApi?.canScrollNext() && "opacity-50"}`}
                />
              </button>
            </div>
          )}
        </div>
      </Carousel>

      {images.length > 1 && (
        <Carousel
          setApi={setThumbnailApi}
          opts={{ align: "start", dragFree: true }}
          className="mx-auto w-full max-w-md"
        >
          <CarouselContent className="ml-1">
            {images.map((media, index) => (
              <CarouselItem key={media.id} className="basis-auto pl-1">
                <button
                  type="button"
                  onClick={() => mainApi?.scrollTo(index)}
                  aria-label={`View media ${index + 1}`}
                  aria-pressed={index === activeIndex}
                  className={cn(
                    "relative size-14 overflow-hidden rounded border-2",
                    index === activeIndex
                      ? "border-primary"
                      : "border-transparent"
                  )}
                >
                  {media.mediaType === "IMAGE" && media.imageUrl ? (
                    <MediaImage
                      src={media.imageUrl}
                      alt={`${name} ${index + 1}`}
                      fill
                      loading="eager"
                      sizes="64px"
                      disableViewer
                      className={cn(
                        "object-cover",
                        index !== activeIndex && "brightness-50"
                      )}
                    />
                  ) : media.videoUrl ? (
                    <ProductMediaPlayer
                      url={media.videoUrl}
                      title={`${name} video thumbnail`}
                      thumbnail
                    />
                  ) : null}
                </button>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      )}
    </div>
  )
}
