import { AccountSectionPage } from "@/features/account/components/account-section-page"

export function ReturnDetailsPage({ returnId }: { returnId: string }) {
  return (
    <AccountSectionPage
      title="Return details"
      description={`Return reference: ${returnId}`}
      message="Return request details will appear here."
    />
  )
}
