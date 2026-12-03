# CommerceOS Storefront

Customer-facing ecommerce experience for browsing products, shopping and managing orders.

![Storefront homepage](../docs/screenshots/storefront/homepage.png)

## Stack

Next.js 16 App Router · React 19 · TypeScript · Tailwind CSS 4 · shadcn/ui · TanStack Query · Zustand · React Hook Form · Zod

## Customer features

- Home, product catalogue, categories, brands and product details
- Search, cart, checkout and wishlist
- Customer registration, login and account/profile
- Orders, returns, payment history and order tracking
- About, Contact, FAQ, privacy and terms pages
- Responsive layouts and Light / Dark / System theme support

## Architecture

- `app/` — App Router pages and layouts
- `features/` — account, auth, catalog, cart, checkout, search, support and other feature UI
- `components/` — shared layout, media and UI components
- `lib/api/` — API clients and request utilities
- `providers/` — TanStack Query and theme providers

The NestJS backend remains the source of truth for customer data, cart, wishlist, checkout, orders and authorization. Use server-side fetching for SEO-critical public pages and TanStack Query for client-side server state; Zustand is for transient UI state.

## Development

```bash
pnpm install
pnpm dev
pnpm lint
pnpm typecheck
pnpm build
```

Default local URL: http://localhost:3000

## Screenshots

- [Products](../docs/screenshots/storefront/products.png)
- [Categories](../docs/screenshots/storefront/categories.png)
- [Product details](../docs/screenshots/storefront/product-detail.png)
- [Cart](../docs/screenshots/storefront/cart.png)
- [Order tracking](../docs/screenshots/storefront/track-order.png)

See [Storefront requirements](PROJECT_REQUIREMENTS.md) and [CommerceOS documentation](../docs/README.md) for detailed SEO, integrations and architecture decisions.
