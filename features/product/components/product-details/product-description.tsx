"use client"

import DOMPurify from "dompurify"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface ProductDescriptionProps {
  description: string | null
  brandName: string | null
  categoryName: string | null
  createdAt: string | Date | null
}

export function ProductDescription({
  description,
  brandName,
  categoryName,
  createdAt,
}: ProductDescriptionProps) {
  const cleanDescription = description
    ? DOMPurify.sanitize(description, {
        USE_PROFILES: {
          html: true,
        },
      })
    : null

  const formattedCreatedAt = createdAt
    ? new Intl.DateTimeFormat("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      }).format(new Date(createdAt))
    : "Not available"

  return (
    <Card className="min-w-0 gap-0 overflow-hidden ">
      <CardHeader className="border-b px-4 py-4 sm:px-5">
        <CardTitle className="text-base font-semibold">
          Product Description
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-7 px-4 py-5 sm:px-5">
        {/* Description */}
        <div className="min-h-20 min-w-0">
          {cleanDescription ? (
            <div
              className="rich-text-content"
              dangerouslySetInnerHTML={{
                __html: cleanDescription,
              }}
            />
          ) : (
            <p className="text-sm text-muted-foreground">
              No description available.
            </p>
          )}
        </div>

        {/* Product Information */}
        <section className="space-y-3">
          <h3 className="text-sm font-semibold">Product Information</h3>

          <dl className="grid grid-cols-1 gap-x-8 sm:grid-cols-2">
            <div className="flex items-start justify-between gap-4 border-t py-3">
              <dt className="text-xs text-muted-foreground">Brand Name</dt>
              <dd className="text-right text-sm font-medium">
                {brandName || "Not specified"}
              </dd>
            </div>

            <div className="flex items-start justify-between gap-4 border-t py-3">
              <dt className="text-xs text-muted-foreground">Category</dt>
              <dd className="text-right text-sm font-medium">
                {categoryName || "Not specified"}
              </dd>
            </div>

            <div className="flex items-start justify-between gap-4 border-t py-3 sm:col-span-2">
              <dt className="text-xs text-muted-foreground">Created At</dt>
              <dd className="text-right text-sm font-medium">
                {formattedCreatedAt}
              </dd>
            </div>
          </dl>
        </section>
      </CardContent>
    </Card>
  )
}
