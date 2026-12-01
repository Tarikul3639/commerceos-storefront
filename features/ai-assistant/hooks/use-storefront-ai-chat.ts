"use client"

import { useMemo, useState } from "react"
import { usePathname } from "next/navigation"
import { useChat } from "@ai-sdk/react"

import {
  createAssistantSystemPrompt,
  createAssistantTransport,
  type AssistantActor,
} from "../api/assistant.api"
import { getAssistantErrorMessage } from "../utils/assistant-error"

export function useStorefrontAIChat(actor: AssistantActor) {
  const pathname = usePathname()
  const transport = useMemo(() => createAssistantTransport(actor), [actor])
  const chatId =
    actor.type === "customer"
      ? "commerceos-storefront-customer-" + actor.customerId
      : "commerceos-storefront-guest"
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  const { messages, sendMessage, status, error, stop } = useChat({
    id: chatId,
    transport,
    onError: (chatError) => {
      setErrorMessage(getAssistantErrorMessage(chatError))
    },
  })

  const send = (text: string) => {
    setErrorMessage(null)
    void sendMessage(
      { text },
      { body: { system: createAssistantSystemPrompt(pathname) } }
    )
  }

  return {
    messages,
    status,
    hasError: Boolean(error),
    errorMessage,
    send,
    stop,
  }
}
