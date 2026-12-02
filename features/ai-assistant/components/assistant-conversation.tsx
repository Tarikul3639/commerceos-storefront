"use client"

import type { UIMessage } from "ai"
import { Bot, LoaderCircle } from "lucide-react"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import {
  Message,
  MessageAvatar,
  MessageContent,
  MessageHeader,
} from "@/components/ui/message"
import { Bubble, BubbleContent } from "@/components/ui/bubble"
import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
} from "@/components/ui/message-scroller"
import { AssistantMessage } from "./assistant-message"

interface AssistantConversationProps {
  messages: UIMessage[]
  userAvatar?: string | null
  isBusy: boolean
  hasError: boolean
  errorMessage: string | null
  onSend: (text: string) => void
}

export function AssistantConversation({
  messages,
  userAvatar,
  isBusy,
  hasError,
  errorMessage,
  onSend,
}: AssistantConversationProps) {
  return (
    <MessageScrollerProvider>
      <MessageScroller className="min-h-0 flex-1">
        <MessageScrollerViewport>
          <MessageScrollerContent className="gap-5 p-4">
            {messages.length === 0 ? (
              <MessageScrollerItem>
                <Message>
                  <MessageAvatar className="min-h-8 min-w-8">
                    <Avatar>
                      <AvatarFallback>
                        <Bot className="size-3.5" />
                      </AvatarFallback>
                    </Avatar>
                  </MessageAvatar>
                  <MessageContent className="min-w-0 gap-2">
                    <MessageHeader className="px-0">
                      CommerceOS Assistant
                    </MessageHeader>
                    <Bubble variant="ghost">
                      <BubbleContent className="px-0 py-1">
                        <p>
                          Hello! I’m your CommerceOS shopping assistant. I can
                          help you discover products, compare options, track
                          orders, and answer questions about shipping and
                          returns. What can I help you with today?
                        </p>
                      </BubbleContent>
                    </Bubble>
                    <div className="flex flex-wrap gap-2 pt-1">
                      {[
                        "Find a product",
                        "Show popular products",
                        "Shipping and return policy",
                      ].map((prompt) => (
                        <Button
                          key={prompt}
                          type="button"
                          variant="outline"
                          size="sm"
                          className="h-auto min-h-8 rounded-full px-3 py-1.5 text-xs whitespace-normal"
                          onClick={() => onSend(prompt)}
                        >
                          {prompt}
                        </Button>
                      ))}
                    </div>
                  </MessageContent>
                </Message>
              </MessageScrollerItem>
            ) : (
              messages.map((message) => (
                <MessageScrollerItem
                  key={message.id}
                  messageId={message.id}
                  scrollAnchor={message.role === "user"}
                >
                  <AssistantMessage message={message} userAvatar={userAvatar} />
                </MessageScrollerItem>
              ))
            )}

            {isBusy && (
              <Message>
                <MessageAvatar>
                  <Avatar size="sm">
                    <AvatarFallback>
                      <Bot className="size-3.5" />
                    </AvatarFallback>
                  </Avatar>
                </MessageAvatar>
                <MessageContent className="gap-1">
                  <MessageHeader className="px-0">
                    CommerceOS Assistant
                  </MessageHeader>
                  <Bubble variant="ghost">
                    <BubbleContent className="flex items-center gap-2 px-0 py-0 text-muted-foreground">
                      <LoaderCircle className="size-3.5 animate-spin" />
                      <span className="text-xs">Thinking...</span>
                    </BubbleContent>
                  </Bubble>
                </MessageContent>
              </Message>
            )}

            {hasError && (
              <Message>
                <MessageContent>
                  <Alert variant="destructive">
                    <AlertDescription>
                      {errorMessage ??
                        "We couldn't send your message right now. Please try again."}
                    </AlertDescription>
                  </Alert>
                </MessageContent>
              </Message>
            )}
          </MessageScrollerContent>
        </MessageScrollerViewport>
        <MessageScrollerButton variant="secondary" size="icon-sm" />
      </MessageScroller>
    </MessageScrollerProvider>
  )
}
