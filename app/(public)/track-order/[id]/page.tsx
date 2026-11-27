import { PublicOrderTrackingPage } from "@/features/orders-track/components/public-order-tracking-page"

export default async function PublicOrderTrackingRoute({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  return <PublicOrderTrackingPage orderNumber={id} />
}
