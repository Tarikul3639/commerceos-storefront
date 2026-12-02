"use client"

import { useMemo, useState, useSyncExternalStore } from "react"
import { useQuery } from "@tanstack/react-query"
import { MessageCircle, X } from "lucide-react"

import { Button } from "@/components/ui/button"
import { useCurrentCustomerQuery } from "@/features/auth/auth.api"
import { getAssistantAccess } from "../api/assistant.api"
import { useStorefrontAIChat } from "../hooks/use-storefront-ai-chat"
import { AssistantPanel } from "./assistant-panel"

const HINT_DISMISSED_STORAGE_KEY =
  "commerceos:storefront-assistant-hint-dismissed"

const subscribeToHintPreference = () => () => {}

const getHintDismissedSnapshot = () =>
  window.localStorage.getItem(HINT_DISMISSED_STORAGE_KEY) === "true"

export function StorefrontAIAssistant() {
  const [open, setOpen] = useState(false)
  const [dismissedInCurrentRender, setDismissedInCurrentRender] =
    useState(false)
  const storedHintDismissed = useSyncExternalStore(
    subscribeToHintPreference,
    getHintDismissedSnapshot,
    () => false
  )
  const isHintDismissed = dismissedInCurrentRender || storedHintDismissed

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

  const dismissHint = () => {
    window.localStorage.setItem(HINT_DISMISSED_STORAGE_KEY, "true")
    setDismissedInCurrentRender(true)
  }

  const openAssistant = () => {
    dismissHint()
    setOpen(true)
  }

  return (
    <>
      {!open && !isHintDismissed && (
        <aside className="fixed right-4 bottom-24 z-60 w-[min(280px,calc(100vw-2rem))] animate-in duration-300 fade-in slide-in-from-bottom-2 sm:right-6 sm:bottom-28">
          <div className="relative rounded-2xl border bg-background p-4 shadow-2xl ring-1 ring-black/5">
            <button
              type="button"
              onClick={dismissHint}
              aria-label="Dismiss assistant tip"
              className="absolute top-2 right-2 rounded-full p-1 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              <X className="size-3.5" />
            </button>

            <div className="mb-2 text-sm font-semibold">Need a hand?</div>

            <p className="mb-3 pr-2 text-sm leading-relaxed text-muted-foreground">
              Ask our shopping assistant about products, orders, or anything in
              our store.
            </p>

            <Button
              type="button"
              size="sm"
              className="w-full rounded-full"
              onClick={openAssistant}
            >
              Chat with us
            </Button>

            <span
              aria-hidden="true"
              className="absolute right-5 -bottom-2 size-4 rotate-45 border-r border-b bg-background"
            />
          </div>
        </aside>
      )}

      <Button
        type="button"
        onClick={openAssistant}
        aria-label="Open shopping assistant"
        aria-expanded={open}
        size="icon-lg"
        className="fixed right-4 bottom-14 z-60 size-12 rounded-full shadow-2xl ring-4 ring-background/80 transition-shadow hover:shadow-[0_12px_35px_-8px_var(--tw-shadow-color)] sm:right-6 sm:bottom-16"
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
