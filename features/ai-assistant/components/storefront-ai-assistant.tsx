"use client"

import { useMemo, useState } from "react"
import { useQuery } from "@tanstack/react-query"
import { MessageCircle, Sparkles, X } from "lucide-react"

import { Button } from "@/components/ui/button"
import { useCurrentCustomerQuery } from "@/features/auth/auth.api"
import { getAssistantAccess } from "../api/assistant.api"
import { useStorefrontAIChat } from "../hooks/use-storefront-ai-chat"
import { AssistantPanel } from "./assistant-panel"

export function StorefrontAIAssistant() {
  const [open, setOpen] = useState(false)
  const [isHintDismissed, setIsHintDismissed] = useState(false)
  const {
    data: customer,
    isLoading: isLoadingCustomer,
    isError: hasCustomerError,
  } = useCurrentCustomerQuery()

  const actor = useMemo(
    () =>
      customer
        ? { type: "customer" as const, customerId: customer.id }
        : { type: "guest" as const },
    [customer]
  )

  const {
    data: access,
    isLoading: isLoadingAccess,
    isError: hasAccessError,
  } = useQuery({
    queryKey: ["storefront-ai-access", actor.type, actor.customerId],
    queryFn: () => getAssistantAccess(actor),
    enabled: !isLoadingCustomer && !hasCustomerError,
    staleTime: 30000,
    refetchInterval: 60000,
    retry: false,
  })

  const canUseAssistant = Boolean(
    !isLoadingCustomer &&
    !hasCustomerError &&
    !isLoadingAccess &&
    !hasAccessError &&
    access?.enabled
  )

  const chat = useStorefrontAIChat(actor)
  const isBusy = chat.status === "submitted" || chat.status === "streaming"

  if (!canUseAssistant) return null

  const openAssistant = () => {
    setIsHintDismissed(true)
    setOpen(true)
  }

  return (
    <>
      {!open && !isHintDismissed && (
        <aside className="fixed bottom-20 left-4 z-60 w-[min(280px,calc(100vw-2rem))] animate-in fade-in slide-in-from-bottom-2 duration-300 sm:bottom-24 sm:left-6">
          <div className="relative rounded-2xl border bg-background p-4 shadow-2xl ring-1 ring-black/5">
            <button
              type="button"
              onClick={() => setIsHintDismissed(true)}
              aria-label="Dismiss assistant tip"
              className="absolute right-2 top-2 rounded-full p-1 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              <X className="size-3.5" />
            </button>
            <div className="mb-2 flex items-center gap-2 text-sm font-semibold">
              <span className="flex size-7 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Sparkles className="size-4" />
              </span>
              Need a hand?
            </div>
            <p className="mb-3 pr-2 text-sm leading-relaxed text-muted-foreground">
              Ask our shopping assistant about products, orders, or anything in our store.
            </p>
            <Button type="button" size="sm" className="w-full rounded-full" onClick={openAssistant}>
              Chat with us
              <MessageCircle className="ml-2 size-4" />
            </Button>
            <span aria-hidden="true" className="absolute -bottom-2 left-5 size-4 rotate-45 border-b border-r bg-background" />
          </div>
        </aside>
      )}

      <Button
        type="button"
        onClick={openAssistant}
        aria-label="Open shopping assistant"
        aria-expanded={open}
        size="icon-lg"
        className="fixed bottom-4 left-4 z-60 size-12 rounded-full shadow-2xl ring-4 ring-background/80 transition-shadow hover:shadow-[0_12px_35px_-8px_var(--tw-shadow-color)] sm:bottom-6 sm:left-6"
      >
        <MessageCircle className="size-5" />
      </Button>

      {open && (
        <AssistantPanel
          messages={chat.messages}
          customerAvatarUrl={customer?.avatarUrl}
          isBusy={isBusy}
          hasError={chat.hasError}
          errorMessage={chat.errorMessage}
          onSend={chat.send}
          onStop={chat.stop}
          onClose={() => setOpen(false)}
        />
      )}
    </>
  )
}
