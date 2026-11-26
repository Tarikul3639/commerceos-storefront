import { OrderDetailsPage } from "@/features/account/orders/components/order-details-page"

export default async function AccountOrderDetailsRoute({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  return <OrderDetailsPage orderId={id} />
}
