import { MapPin, Plus } from "lucide-react"

import { Button } from "@/components/ui/button"

interface AddressesEmptyStateProps {
  onAdd: () => void
}

export function AddressesEmptyState({ onAdd }: AddressesEmptyStateProps) {
  return (
    <div className="flex min-h-64 flex-col items-center justify-center border border-dashed px-5 py-10 text-center">
      <MapPin className="mb-3 size-8 text-muted-foreground" />
      <h2 className="font-medium">No saved addresses yet</h2>
      <p className="mt-1 max-w-sm text-sm text-muted-foreground">
        Add a delivery address to make your next checkout faster.
      </p>
      <Button onClick={onAdd} className="mt-4">
        <Plus className="mr-2 size-4" /> Add address
      </Button>
    </div>
  )
}
