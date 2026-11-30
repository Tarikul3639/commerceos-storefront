"use client"

import Image from "next/image"
import {
  createContext,
  type ReactNode,
  type WheelEvent,
  type MouseEvent,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react"
import { ChevronLeft, ChevronRight, RotateCcw, X } from "lucide-react"
import { Dialog, DialogContent, DialogHeader } from "@/components/ui/dialog"
import { cn } from "@/lib/utils"

type ViewerImage = { src: string; alt?: string }
type ViewerContextValue = {
  open: (images: ViewerImage[], index?: number) => void
}

const ViewerContext = createContext<ViewerContextValue | null>(null)

export function MediaViewerProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<ViewerImage[]>([])
  const [index, setIndex] = useState(0)
  const [visible, setVisible] = useState(false)

  const open = useCallback((images: ViewerImage[], initialIndex = 0) => {
    if (!images.length) return
    setItems(images)
    setIndex(Math.max(0, Math.min(initialIndex, images.length - 1)))
    setVisible(true)
  }, [])

  return (
    <ViewerContext.Provider value={{ open }}>
      {children}
      <MediaImageViewer
        images={items}
        currentIndex={index}
        open={visible}
        onOpenChange={setVisible}
        onIndexChange={setIndex}
      />
    </ViewerContext.Provider>
  )
}

function MediaImageViewer({
  images,
  currentIndex,
  open,
  onOpenChange,
  onIndexChange,
}: {
  images: ViewerImage[]
  currentIndex: number
  open: boolean
  onOpenChange: (open: boolean) => void
  onIndexChange: (index: number) => void
}) {
  const [zoom, setZoom] = useState(1)
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [origin, setOrigin] = useState({ x: 0, y: 0 })
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 })
  const [isDragging, setIsDragging] = useState(false)
  const imageRef = useRef<HTMLImageElement>(null)
  const current = images[currentIndex]
  const hasMultipleImages = images.length > 1

  const resetZoom = useCallback(() => {
    setZoom(1)
    setPosition({ x: 0, y: 0 })
    setOrigin({ x: 0, y: 0 })
    setIsDragging(false)
  }, [])

  useEffect(() => {
    if (!open || !hasMultipleImages) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") {
        resetZoom()
        onIndexChange((currentIndex - 1 + images.length) % images.length)
      } else if (event.key === "ArrowRight") {
        resetZoom()
        onIndexChange((currentIndex + 1) % images.length)
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [
    open,
    hasMultipleImages,
    currentIndex,
    images.length,
    onIndexChange,
    resetZoom,
  ])

  const changeImage = (nextIndex: number) => {
    resetZoom()
    onIndexChange((nextIndex + images.length) % images.length)
  }

  const handleWheel = (event: WheelEvent<HTMLDivElement>) => {
    const image = imageRef.current
    if (!image) return

    event.preventDefault()
    const rect = image.getBoundingClientRect()
    const point = {
      x: (event.clientX - rect.left) / zoom,
      y: (event.clientY - rect.top) / zoom,
    }
    const nextZoom = Math.min(
      Math.max(zoom * (event.deltaY > 0 ? 0.9 : 1.1), 1),
      8
    )
    if (nextZoom === 1) {
      resetZoom()
      return
    }

    setPosition((previous) => ({
      x: previous.x + zoom * (point.x - origin.x) + origin.x - point.x,
      y: previous.y + zoom * (point.y - origin.y) + origin.y - point.y,
    }))
    setOrigin(point)
    setZoom(nextZoom)
  }

  const handleMouseDown = (event: MouseEvent<HTMLDivElement>) => {
    if (zoom <= 1) return
    setIsDragging(true)
    setDragStart({
      x: event.clientX - position.x,
      y: event.clientY - position.y,
    })
  }

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (!isDragging) return
    setPosition({
      x: event.clientX - dragStart.x,
      y: event.clientY - dragStart.y,
    })
  }

  if (!current) return null

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        showCloseButton={false}
        className="h-screen! w-screen! max-w-none! overflow-hidden border-0 bg-background p-0 text-foreground shadow-none sm:h-auto! sm:max-h-[90vh] sm:max-w-5xl!"
      >
        <DialogHeader className="absolute top-0 right-0 left-0 z-50 flex-row items-center justify-between border-b border-border bg-background/85 px-4 py-3 backdrop-blur-sm">
          <span className="truncate text-sm font-medium text-foreground">
            {current.alt}
          </span>
          <div className="flex shrink-0 items-center gap-2">
            {hasMultipleImages && (
              <span className="rounded-full bg-muted px-3 py-1 text-xs text-muted-foreground">
                {currentIndex + 1} / {images.length}
              </span>
            )}
            {zoom > 1 && (
              <button
                type="button"
                onClick={resetZoom}
                aria-label="Reset zoom"
                className="flex size-8 items-center justify-center rounded-full bg-muted text-foreground transition hover:bg-accent"
              >
                <RotateCcw className="size-4" />
              </button>
            )}
            <button
              type="button"
              onClick={() => onOpenChange(false)}
              aria-label="Close image preview"
              className="flex size-8 items-center justify-center rounded-full bg-muted text-foreground transition hover:bg-accent"
            >
              <X className="size-4" />
            </button>
          </div>
        </DialogHeader>

        <div
          onWheel={handleWheel}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={() => setIsDragging(false)}
          onMouseLeave={() => setIsDragging(false)}
          className={cn(
            "flex h-screen w-full items-center justify-center overflow-hidden p-6 pt-16 pb-24 sm:h-[80vh]",
            zoom > 1 && "cursor-grab",
            isDragging && "cursor-grabbing"
          )}
        >
          <Image
            ref={imageRef}
            src={current.src}
            alt={current.alt ?? ""}
            width={1600}
            height={1200}
            unoptimized
            draggable={false}
            style={{
              transform: `translate(${position.x}px, ${position.y}px) scale(${zoom})`,
              transformOrigin: `${origin.x}px ${origin.y}px`,
            }}
            className="max-h-full max-w-full object-contain select-none"
          />
        </div>

        {hasMultipleImages && (
          <>
            <button
              type="button"
              onClick={() => changeImage(currentIndex - 1)}
              aria-label="Previous image"
              className="absolute top-1/2 left-4 z-50 flex size-10 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-background/85 text-foreground shadow-sm backdrop-blur-sm transition hover:bg-accent"
            >
              <ChevronLeft className="size-6" />
            </button>
            <button
              type="button"
              onClick={() => changeImage(currentIndex + 1)}
              aria-label="Next image"
              className="absolute top-1/2 right-4 z-50 flex size-10 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-background/85 text-foreground shadow-sm backdrop-blur-sm transition hover:bg-accent"
            >
              <ChevronRight className="size-6" />
            </button>
            <div className="absolute bottom-4 left-1/2 z-50 flex max-w-[90%] -translate-x-1/2 gap-2 overflow-x-auto rounded-lg border border-border bg-background/85 p-2 shadow-sm backdrop-blur-sm">
              {images.map((image, imageIndex) => (
                <button
                  key={`${image.src}-${imageIndex}`}
                  type="button"
                  onClick={() => changeImage(imageIndex)}
                  aria-label={`View image ${imageIndex + 1}`}
                  aria-pressed={imageIndex === currentIndex}
                  className={cn(
                    "size-14 shrink-0 overflow-hidden rounded-md border-2 transition",
                    imageIndex === currentIndex
                      ? "border-primary"
                      : "border-transparent opacity-60 hover:opacity-100"
                  )}
                >
                  <Image
                    src={image.src}
                    alt={image.alt ?? ""}
                    width={56}
                    height={56}
                    unoptimized
                    className="size-full object-cover"
                  />
                </button>
              ))}
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  )
}

export function useMediaViewer() {
  const context = useContext(ViewerContext)
  if (!context)
    throw new Error("useMediaViewer must be used within MediaViewerProvider")
  return context
}
