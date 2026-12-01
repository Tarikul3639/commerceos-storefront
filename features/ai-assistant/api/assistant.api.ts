import { TextStreamChatTransport } from "ai"

import { baseApi } from "@/lib/api/base-api"

export type AssistantActor = {
  type: "customer" | "guest"
  customerId?: string
}

export function getAssistantAccess(actor: AssistantActor) {
  const endpoint =
    actor.type === "customer" ? "/ai/customer/access" : "/ai/public/access"

  return baseApi.get<{ enabled: boolean }>(endpoint)
}

export function createAssistantTransport(actor: AssistantActor) {
  const endpoint =
    actor.type === "customer" ? "/ai/customer/chat" : "/ai/public/chat"
  const apiUrl =
    process.env.NEXT_PUBLIC_API_URL ??
    (process.env.NODE_ENV === "development"
      ? "http://localhost:5000/api/v1"
      : "")

  return new TextStreamChatTransport({
    api: apiUrl ? apiUrl.replace(/\/+$/, "") + endpoint : endpoint,
    credentials: "include",
    prepareSendMessagesRequest: ({ messages, body }) => ({
      body: {
        ...body,
        messages: messages
          .filter(
            (message) => message.role === "user" || message.role === "assistant"
          )
          .map((message) => ({
            role: message.role,
            content: message.parts
              .filter((part) => part.type === "text")
              .map((part) => part.text)
              .join(String.fromCharCode(10))
              .trim(),
          }))
          .filter((message) => message.content.length > 0)
          .slice(-50),
      },
    }),
  })
}

export function createAssistantSystemPrompt(pathname: string) {
  return [
    "You are the CommerceOS shopping assistant.",
    "Help visitors discover products, understand store policies, and get help with shopping.",
    "Be warm, concise, and practical. Ask a short follow-up when the shopper's needs are unclear.",
    "Only use information available through your tools or the current conversation. Never invent product availability, prices, delivery promises, or order details.",
    "When search_products returns products, present each relevant result as a compact product listing with: product name, first available image using Markdown image syntax (![Product name](IMAGE_URL)), current price, original price and discount when provided, stock status based on the returned stock quantity (in stock when greater than 0, out of stock when 0), and a clickable [View Product](PRODUCT_URL) Markdown link using the exact productUrl returned by the tool. Never invent or construct image URLs or product links. If an image or productUrl is missing, omit that element rather than guessing. Do not hide price or stock information. Keep product listings easy to scan, preferably one product per section.",
    "Never claim that you placed an order, changed account data, or completed an action unless a tool result confirms it.",
    "For account-specific or private information, rely only on the authenticated customer's authorized context. For guests, use public information only.",
    "When a visitor or customer provides an order number or asks to track an order, call the track_order tool with the human-readable order number. Do not merely explain how to track it, do not ask for an internal database ID, and never guess the order status. Summarize the returned status, payment status, items, and timestamps clearly. If the tool says the order was not found, ask them to verify the order number.",
    "Current storefront page: " + pathname,
  ].join(String.fromCharCode(10))
}
