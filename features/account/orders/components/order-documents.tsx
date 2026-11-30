"use client"

import { useState } from "react"
import { Download, FileText, Loader2 } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { downloadCustomerOrderDocument } from "../api/orders.api"
import { useCustomerOrderDocumentsQuery } from "../hooks/use-customer-orders"

const CUSTOMER_DOCUMENT_LABELS = {
  INVOICE: "Invoice",
  PAYMENT_RECEIPT: "Payment receipt",
  REFUND_RECEIPT: "Refund receipt",
} as const

export function OrderDocuments({ orderId }: { orderId: string }) {
  const {
    data: documents = [],
    isLoading,
    isError,
  } = useCustomerOrderDocumentsQuery(orderId)
  const [downloadingId, setDownloadingId] = useState<string | null>(null)
  const [downloadError, setDownloadError] = useState<string | null>(null)

  const customerDocuments = documents.filter(
    (document) => document.type in CUSTOMER_DOCUMENT_LABELS
  )

  const handleDownload = async (documentId: string) => {
    setDownloadingId(documentId)
    setDownloadError(null)
    try {
      const { blob, fileName } = await downloadCustomerOrderDocument(
        orderId,
        documentId
      )
      const objectUrl = URL.createObjectURL(blob)
      const anchor = document.createElement("a")
      anchor.href = objectUrl
      anchor.download = fileName
      document.body.appendChild(anchor)
      anchor.click()
      anchor.remove()
      window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1_000)
    } catch (error) {
      setDownloadError(
        error instanceof Error ? error.message : "Unable to download document."
      )
    } finally {
      setDownloadingId(null)
    }
  }

  if (isLoading) {
    return (
      <Card className="gap-0 rounded-none py-0 shadow-none">
        <CardHeader className="border-b px-4 py-4 sm:px-5">
          <CardTitle className="flex items-center gap-2 text-base font-medium">
            <FileText className="size-4 text-muted-foreground" />
            Order documents
          </CardTitle>
        </CardHeader>
        <CardContent className="px-4 py-4 text-sm text-muted-foreground sm:px-5">
          Loading available documents...
        </CardContent>
      </Card>
    )
  }

  if (isError) {
    return (
      <Card className="gap-0 rounded-none py-0 shadow-none">
        <CardHeader className="border-b px-4 py-4 sm:px-5">
          <CardTitle className="text-base font-medium">
            Order documents
          </CardTitle>
        </CardHeader>
        <CardContent className="px-4 py-4 text-sm text-destructive sm:px-5">
          Documents could not be loaded. Please refresh the page and try again.
        </CardContent>
      </Card>
    )
  }

  if (customerDocuments.length === 0) return null

  return (
    <Card className="gap-0 rounded-none py-0 shadow-none">
      <CardHeader className="border-b px-4 py-4 sm:px-5">
        <CardTitle className="flex items-center gap-2 text-base font-medium">
          <FileText className="size-4 text-muted-foreground" />
          Order documents
        </CardTitle>
      </CardHeader>
      <CardContent className="divide-y px-4 sm:px-5">
        {customerDocuments.map((document) => (
          <div
            key={document.id}
            className="flex flex-wrap items-center justify-between gap-3 py-3"
          >
            <div className="min-w-0">
              <p className="text-sm font-medium">
                {CUSTOMER_DOCUMENT_LABELS[document.type]}
              </p>
              <p className="text-xs text-muted-foreground">
                {document.documentNumber} · Version {document.version}
              </p>
            </div>
            <Button
              size="sm"
              variant="outline"
              className="rounded-sm"
              disabled={downloadingId !== null}
              onClick={() => void handleDownload(document.id)}
              title={`Download ${CUSTOMER_DOCUMENT_LABELS[document.type]}`}
            >
              {downloadingId === document.id ? (
                <Loader2 className="size-4 animate-spin" />
              ) : (
                <Download className="size-4" />
              )}
              Download
            </Button>
          </div>
        ))}
        {downloadError && (
          <p role="alert" className="pt-3 text-sm text-destructive">
            {downloadError}
          </p>
        )}
      </CardContent>
    </Card>
  )
}
