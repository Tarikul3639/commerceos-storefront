import Link from "next/link"
import Image from "next/image"
import { storeConfig } from "@/config/store.config"
import { cn } from "@/lib/utils"

export function Logo({
  inverted = false,
  className,
}: {
  inverted?: boolean
  className?: string
}) {
  return (
    <Link
      href="/"
      aria-label={storeConfig.name}
      className={cn(
        "inline-flex items-center gap-2 text-xl font-bold tracking-tight",
        inverted ? "text-primary-foreground" : "text-foreground",
        className
      )}
    >
      {storeConfig.logo ? (
        <Image
          src={storeConfig.logo}
          alt={storeConfig.name}
          width={160}
          height={44}
          className="h-9 w-auto object-contain"
          priority
        />
      ) : (
        storeConfig.name
      )}
    </Link>
  )
}
