"use client"

import Image from "next/image"
import { Maximize2, Minimize2, Sparkles, X } from "lucide-react"

import { Button } from "@/components/ui/button"
import { storeConfig } from "@/config/store.config"

interface AssistantHeaderProps {
  isFullscreen: boolean
  onToggleFullscreen: () => void
  onClose: () => void
}

export function AssistantHeader({
  isFullscreen,
  onToggleFullscreen,
  onClose,
}: AssistantHeaderProps) {
  return (
    <div className="flex h-12 shrink-0 items-center justify-between gap-3 bg-background px-4 text-foreground">
      <div className="flex min-w-0 items-center gap-2.5">
        <div className="relative flex size-8 shrink-0 items-center justify-center overflow-hidden rounded-sm bg-muted">
          {storeConfig.logo ? (
            <Image
              src={storeConfig.logo}
              alt={`${storeConfig.name} logo`}
              fill
              sizes="32px"
              className="object-contain"
            />
          ) : (
            <Sparkles className="size-4 text-muted-foreground" />
          )}
        </div>

        <h2 className="truncate text-sm font-semibold">{storeConfig.name}</h2>
      </div>

      <div className="flex shrink-0 items-center gap-1">
        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          className="hidden text-muted-foreground hover:bg-muted hover:text-foreground sm:inline-flex"
          onClick={onToggleFullscreen}
          aria-label={
            isFullscreen ? "Restore assistant window" : "Expand assistant"
          }
          title={isFullscreen ? "Restore window" : "Expand to full screen"}
        >
          {isFullscreen ? (
            <Minimize2 className="size-4" />
          ) : (
            <Maximize2 className="size-4" />
          )}
        </Button>

        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          className="text-muted-foreground hover:bg-muted hover:text-foreground"
          onClick={onClose}
          aria-label="Close assistant"
          title="Close"
        >
          <X className="size-4" />
        </Button>
      </div>
    </div>
  )
}
