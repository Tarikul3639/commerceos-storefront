import { ReturnDetailsPage } from "@/features/account/returns/components/return-details-page"

export default async function AccountReturnDetailsRoute({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  return <ReturnDetailsPage returnId={id} />
}
