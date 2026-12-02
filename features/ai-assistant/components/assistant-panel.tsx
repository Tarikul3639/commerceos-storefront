"use client"

import { useState } from "react"
import type { UIMessage } from "ai"

import { AssistantComposer } from "./assistant-composer"
import { AssistantConversation } from "./assistant-conversation"
import { AssistantHeader } from "./assistant-header"

interface AssistantPanelProps {
  messages: UIMessage[]
  customerAvatarUrl?: string | null
  isBusy: boolean
  hasError: boolean
  errorMessage: string | null
  onSend: (text: string) => void
  onStop: () => void
  onClose: () => void
}

export function AssistantPanel({
  messages,
  customerAvatarUrl,
  isBusy,
  hasError,
  errorMessage,
  onSend,
  onStop,
  onClose,
}: AssistantPanelProps) {
  const [isFullscreen, setIsFullscreen] = useState(false)

  return (
    <section
      role="dialog"
      aria-modal="true"
      aria-label="CommerceOS shopping assistant"
      className={
        "fixed z-70 flex flex-col overflow-hidden border bg-background shadow-2xl ring-1 shadow-primary/20 ring-black/5 transition-[inset,width,height,border-radius] duration-200 " +
        (isFullscreen
          ? "inset-0 h-dvh w-screen"
          : "inset-0 h-dvh w-screen rounded-none sm:inset-auto sm:right-5 sm:bottom-5 sm:h-[min(680px,calc(100dvh-2.5rem))] sm:w-[min(420px,calc(100vw-2.5rem))] sm:rounded-xl")
      }
    >
      <header className="sticky top-0 z-20 shrink-0 border-b bg-background">
        <AssistantHeader
          isFullscreen={isFullscreen}
          onToggleFullscreen={() => setIsFullscreen((current) => !current)}
          onClose={onClose}
        />
      </header>

      <main className="flex min-h-0 flex-1 flex-col overflow-hidden">
        <AssistantConversation
          messages={messages}
          userAvatar={customerAvatarUrl}
          isBusy={isBusy}
          hasError={hasError}
          errorMessage={errorMessage}
          onSend={onSend}
        />
      </main>

      <footer className="sticky bottom-0 z-20 shrink-0 bg-background">
        <AssistantComposer
          isFullscreen={isFullscreen}
          isBusy={isBusy}
          onSend={onSend}
          onStop={onStop}
        />
      </footer>
    </section>
  )
}
