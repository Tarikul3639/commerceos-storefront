"use client"

import { useState, type FormEvent, type KeyboardEvent } from "react"
import { Send, Square } from "lucide-react"

import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupTextarea,
} from "@/components/ui/input-group"

interface AssistantComposerProps {
  isFullscreen?: boolean
  isBusy: boolean
  onSend: (text: string) => void
  onStop: () => void
}

export function AssistantComposer({
  isFullscreen = false,
  isBusy,
  onSend,
  onStop,
}: AssistantComposerProps) {
  const [input, setInput] = useState("")

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const prompt = input.trim()
    if (!prompt || isBusy) return
    onSend(prompt)
    setInput("")
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault()
      event.currentTarget.form?.requestSubmit()
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={
        "mx-auto w-full shrink-0 space-y-2 px-3 pb-3 sm:px-4 " +
        (isFullscreen ? "max-w-4xl pt-3 sm:pt-4 sm:pb-5" : "max-w-none pb-2")
      }
    >
      <InputGroup className="rounded-2xl">
        <InputGroupTextarea
          value={input}
          onChange={(event) => setInput(event.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Ask anything..."
          rows={1}
          maxLength={20_000}
          disabled={isBusy}
          aria-label="Message the AI assistant"
          className={
            "field-sizing-content max-h-36! min-h-8! overflow-y-auto rounded-2xl! px-3 py-1.5 pr-11 text-sm " +
            (isFullscreen ? "sm:min-h-11! sm:px-4 sm:py-2 sm:text-sm" : "")
          }
        />
        <InputGroupAddon
          align="inline-end"
          className={`absolute right-2 z-10 p-0 ${isFullscreen ? "bottom-2 pr-1" : "bottom-0.5"}`}
        >
          {isBusy ? (
            <InputGroupButton
              type="button"
              variant="secondary"
              size="icon-sm"
              onClick={onStop}
              aria-label="Stop generating"
            >
              <Square className="size-3.5 fill-current" />
            </InputGroupButton>
          ) : (
            <InputGroupButton
              type="submit"
              variant="default"
              size="icon-sm"
              className="rounded-full"
              disabled={!input.trim()}
              aria-label="Send message"
            >
              <Send className="size-3.5" />
            </InputGroupButton>
          )}
        </InputGroupAddon>
      </InputGroup>
      <p className="text-center text-[10px] text-muted-foreground">
        AI responses can be inaccurate. Review important information.
      </p>
    </form>
  )
}
