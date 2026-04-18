# Velvet & Gilt Studio — Project Rules
> Production-grade. Token-efficient. Read fully before writing any code.

---

## ⚠️ AGENT BOOTSTRAP

<!-- BEGIN:nextjs-agent-rules -->
This version has breaking changes — APIs, conventions, and file structure may differ from training data.
Read `node_modules/next/dist/docs/` before writing Next.js code. Heed all deprecation notices.
<!-- END:nextjs-agent-rules -->

Before writing ANY code:
1. Check `node_modules` docs for the relevant API
2. Read EVERY existing file in the affected folder first
3. Never assume a file, hook, or type exists — verify it
4. TypeScript strict mode is ON — no `any`, no implicit types, ever

---

## 📁 CURRENT PROJECT STRUCTURE (Source of Truth)

```
web/                                   # ← root is web/, not frontend/
├── .env.local
├── next.config.ts                     # Image remote patterns for DummyJSON
├── tailwind.config.ts                 # Design system & token definitions
├── package.json
│
└── src/
    ├── app/                           # App Router — flat routes, no route groups
    │   ├── about/
    │   │   └── page.tsx
    │   ├── build/                     # Bespoke Hamper Builder
    │   │   └── page.tsx
    │   ├── cart/
    │   │   ├── CartClient.tsx         # 'use client' boundary
    │   │   └── page.tsx               # Server wrapper
    │   ├── checkout/
    │   │   ├── CheckoutClient.tsx     # 'use client' boundary
    │   │   └── page.tsx
    │   ├── journal/
    │   │   ├── [slug]/
    │   │   │   └── page.tsx
    │   │   └── page.tsx
    │   ├── product/
    │   │   └── [id]/
    │   │       └── page.tsx
    │   ├── shop/
    │   │   ├── error.tsx              # Error boundary segment
    │   │   ├── loading.tsx            # Skeleton/loading UI
    │   │   └── page.tsx
    │   ├── layout.tsx                 # Studio shell — global metadata, fonts, nav
    │   ├── page.tsx                   # Home — parallel fetches
    │   ├── sitemap.ts                 # Dynamic sitemap (static + API products)
    │   └── globals.css                # Design tokens — DO NOT move
    │
    ├── components/                    # Hierarchical structure — organized by domain
    │   ├── ui/                        # Dumb, reusable — ProductCard, BoutiqueImage, SEOSchema
    │   ├── features/                  # Smart, domain-specific — AddToCart, ShopFilters, Builder
    │   └── layout/                    # Header, Footer
    │
    ├── lib/                           # The Atelier — Logic & Adapters
    │   ├── api.ts                     # Raw fetch only — zero transforms
    │   └── adapter.ts                 # Branding Engine — ONLY transform point
    │
    ├── store/                         # Zustand — shared global state
    │   ├── useCartStore.ts
    │   ├── useBuilderStore.ts
    │   ├── useWishlistStore.ts
    │   └── useAuthStore.ts            # Implemented — JWT session state
    │
    └── data/                          # Shared types & static data
        ├── products.ts                # Product types & static product data
        └── journal.ts                 # Journal/blog types & static entries
```

---

## 🗺️ ARCHITECTURE ROADMAP (Planned — Do Not Create Ahead of Schedule)

These folders do not exist yet. Create them only when their first file is needed:

```
src/
├── hooks/          # When first shared custom hook is needed
├── types/          # When types outgrow src/data/ (split product.types.ts, api.types.ts)
└── services/       # When backend replaces DummyJSON (product.service.ts, auth.service.ts)
```

When `components/` grows, keep the nested hierarchy clean.

---

## ⚙️ STACK

| Layer | Tech | Notes |
|---|---|---|
| Framework | Next.js 14/15 | App Router only — no /pages |
| Language | TypeScript | Strict mode — no exceptions |
| State | Zustand | Persistent, modular stores |
| Styling | TailwindCSS | Custom luxury tokens only |
| Data (now) | DummyJSON API | Via adapter only |
| Data (planned) | Node.js + Express + MongoDB | See Migration section |
| Auth | Implemented | JWT + HTTP-only cookies |
| Validation | Not yet implemented | Zod via /shared/schemas when added |
| SEO | JSON-LD via SEOSchema.tsx | Required on product/journal pages |

---

## 🎨 DESIGN SYSTEM — NEVER DEVIATE

Source of truth: `tailwind.config.ts` + `src/app/globals.css`

```
Primary:   Deep Velvet — Royal Blues / Teals
Secondary: Gilt        — Gold shimmers, transitions, accents
Surface:   Muted premium neutrals (MD3-inspired)
```

Rules:
- Always use CSS custom properties from globals.css — never raw hex
- Always use Tailwind utility classes — never inline styles
- Gilt = CTAs, badges, hover states, price highlights, accents
- Deep Velvet = backgrounds, headings, structural elements
- Neutrals = body text, borders, card surfaces
- next.config.ts controls allowed image domains — update it when adding new sources

---

## 🔄 THE ADAPTER PATTERN — MOST IMPORTANT RULE

```
API Response → lib/api.ts (raw fetch) → lib/adapter.ts (transform) → Component
```

### lib/api.ts — fetch only, zero transforms
```ts
// CORRECT — returns raw shape, no branding
export const fetchProductById = async (id: string): Promise<RawProduct> => {
  const res = await fetch(`${BASE_URL}/products/${id}`, {
    next: { revalidate: 3600 },
  });
  if (!res.ok) throw new Error(`Fetch failed: ${id}`);
  return res.json();
};

// WRONG — never transform inside api.ts
const raw = await fetch(...);
return { ...raw, badge: 'Concierge Choice' }; // NEVER
```

### lib/adapter.ts — ONLY place for branding transforms
```ts
// All luxury descriptions, badge logic, content synthesis — ONLY here
export const adaptDummyToVelvet = (raw: RawProduct): VelvetProduct => ({
  id:          raw.id,
  title:       generateLuxuryTitle(raw.title),
  description: generatePremiumDescription(raw.description, raw.category),
  badge:       assignLuxuryBadge(raw.rating, raw.stock),
  price:       raw.price,
  images:      raw.images,
  unboxing:    synthesizeUnboxingContent(raw),
});
```

### Migration rule — switching DummyJSON to Express:
> Only `api.ts` and `adapter.ts` change. Zero UI components change.

```ts
// api.ts before
fetch('https://dummyjson.com/products')

// api.ts after
fetch(`${process.env.NEXT_PUBLIC_API_URL}/products`)

// adapter.ts gets updated RawProduct input type
// VelvetProduct output type stays identical — UI untouched
```

---

## 🗂️ DATA LIFECYCLE — ALWAYS FOLLOW THIS ORDER

```
1. Request  → User visits a page or triggers an action
2. Fetch    → api.ts calls DummyJSON (now) / Express (later)
3. Adapt    → adapter.ts transforms raw → VelvetProduct
4. Render   → Server Component hydrates view with branded data
5. SEO      → SEOSchema.tsx injects JSON-LD concurrently
6. State    → User actions captured by Zustand, persisted locally
```

---

## 🖥️ SERVER vs CLIENT COMPONENT PATTERN

Next.js App Router: all components are Server by default.

```ts
// page.tsx — Server Component — fetches, adapts, passes props down
export default async function ProductPage({ params }: { params: { id: string } }) {
  const raw = await fetchProductById(params.id);
  const product = adaptDummyToVelvet(raw);
  return <ProductClient product={product} />;
}

// ProductClient.tsx — 'use client' — handles interactions
'use client';
export const ProductClient = ({ product }: { product: VelvetProduct }) => {
  const addItem = useCartStore(s => s.addItem);
  return <button onClick={() => addItem(product)}>Add to Cart</button>;
};
```

### Current Client boundaries in the project:
- `cart/CartClient.tsx` — cart interactions
- `checkout/CheckoutClient.tsx` — form + payment interactions
- `build/page.tsx` — builder is interactive (likely full client)
- `components/AddToCart.tsx` — commerce interaction, must be `'use client'`
- `components/ProductCard.tsx` — has cart/wishlist logic, must be `'use client'`

### Rule:
- Push `'use client'` as deep as possible — keep pages as Server Components
- Never add `'use client'` to `layout.tsx`
- Never fetch data inside a Client Component — pass it as props from Server

---

## 🏪 ZUSTAND STORES

```ts
// Always use persist middleware for stores that survive page refresh
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items:      [],
      addItem:    (item) => set(s => ({ items: [...s.items, item] })),
      removeItem: (id)   => set(s => ({ items: s.items.filter(i => i.id !== id) })),
      clearCart:  ()     => set({ items: [] }),
      total:      ()     => get().items.reduce((sum, i) => sum + i.price * i.qty, 0),
    }),
    { name: 'velvet-cart' }
  )
);
```

Store responsibilities:
- `useCartStore`      — hamper composition, item qty, pricing, local persistence
- `useBuilderStore`   — multi-step builder progress, step state, draft saving
- `useWishlistStore`  — "Objects of Desire" collection across session

Rules:
- Never fetch data inside a store — stores hold state only
- Always use `persist` for cart and wishlist
- `useAuthStore` does not exist yet — create it only when auth is implemented
- When auth is added: store `{ user, isAuthenticated }` only — never the raw JWT

---

## 🔍 SEO LAYER

```ts
// Required on every product page
<SEOSchema type="Product" data={{ name, description, price, image }} />

// Required on every journal/blog page
<SEOSchema type="BlogPosting" data={{ title, datePublished, author }} />

// Required on catalog/collection pages
<SEOSchema type="BreadcrumbList" data={breadcrumbs} />
```

```ts
// sitemap.ts — merges static routes + dynamic API products + journal entries
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [products, posts] = await Promise.all([
    fetchAllProducts(),
    fetchAllJournalEntries(),
  ]);
  return [
    { url: '/',        priority: 1.0 },
    { url: '/shop',    priority: 0.9 },
    { url: '/journal', priority: 0.7 },
    ...products.map(p => ({ url: `/product/${p.id}`,    priority: 0.8 })),
    ...posts.map(p    => ({ url: `/journal/${p.slug}`,  priority: 0.6 })),
  ];
}
```

SEO rules:
- Every `page.tsx` exports `generateMetadata` or static `metadata`
- `robots.ts` must block: `/cart`, `/checkout`, `/build` (unless indexed intentionally)
- Product images require descriptive `alt` — never empty string
- Page titles: `{Name} | Velvet & Gilt Studio`
- `product/[id]/page.tsx` must include JSON-LD Product schema
- `journal/[slug]/page.tsx` must include JSON-LD BlogPosting schema

---

## 🔒 CACHING STRATEGY

```ts
// Editorial — long cache
fetch(url, { next: { revalidate: 86400 } });  // 24h — journal, about

// Catalog — medium cache
fetch(url, { next: { revalidate: 3600 } });   // 1h — shop, product/[id], home

// Transactional — no cache
fetch(url, { cache: 'no-store' });             // cart, checkout, account (future)
```

---

## 🔄 RESILIENCE LAYER

```
shop/loading.tsx  — skeleton UI while page.tsx fetches
shop/error.tsx    — error boundary for catalog failures
```

Rules:
- Add `loading.tsx` to any route that has async data fetching
- Add `error.tsx` to any route where failure should not crash the whole app
- `error.tsx` must be a Client Component (`'use client'`)
- Priority: add resilience to `product/[id]/` and `journal/[slug]/` next

```ts
// app/shop/error.tsx
'use client';
export default function ShopError({ error, reset }: { error: Error; reset: () => void }) {
  return (
    <div>
      <p>Something went wrong in the boutique.</p>
      <button onClick={reset}>Try again</button>
    </div>
  );
}
```

---

## 🖼️ COMPONENTS — CURRENT RULES

### BoutiqueImage — always use, never raw img tag
```ts
// Handles: lazy loading, blur placeholder, Next.js image optimization
// priority=true only for above-the-fold hero images
<BoutiqueImage src={url} alt={descriptiveAltText} priority={isHero} />
```

### ProductCard — is a Client Component
```ts
// Has cart + wishlist interactions — must stay 'use client'
// Used in: home page, shop page, product/[id] related section
// Always receives VelvetProduct — never RawProduct
```

### AddToCart — is a Client Component
```ts
// Isolated commerce interaction — keeps Server Components clean
// Calls useCartStore directly
// Only prop it needs: the VelvetProduct item
```

### SEOSchema — Server Component, no interactivity
```ts
// Renders <script type="application/ld+json"> into <head>
// Must receive fully adapted VelvetProduct — never raw API data
```

---

## 📝 TYPESCRIPT — STRICT MODE

```ts
// Always type function inputs and outputs
const adaptProduct = (raw: RawProduct): VelvetProduct => { ... }

// Never use any
const transform = (data: any) => { ... }     // NEVER

// Keep raw and adapted types separate — both live in src/data/ for now
// raw API shape → RawProduct (what DummyJSON/backend returns)
// adapted shape → VelvetProduct (what all components receive)

// When src/data/ gets too large, split into:
// src/types/api.types.ts    — RawProduct, RawPost
// src/types/product.types.ts — VelvetProduct, VelvetPost
```

---

## 🔄 BACKEND MIGRATION CHECKLIST

When switching DummyJSON → Express + MongoDB:

```
□ Add NEXT_PUBLIC_API_URL to .env.local
□ Update BASE_URL in lib/api.ts
□ Update fetch functions in lib/api.ts to match new endpoint shapes
□ Update RawProduct type in src/data/products.ts (or new types/ folder)
□ Update adaptDummyToVelvet() in lib/adapter.ts for new input shape
□ VelvetProduct type stays the same — zero UI changes
□ Update sitemap.ts if product ID format changes (number → ObjectId string)
□ Create src/services/ folder for authenticated API calls
□ Implement useAuthStore when JWT auth is ready
□ Add middleware.ts to protect /checkout and /account routes
□ Update next.config.ts image domains (remove dummyjson.com, add your CDN)
□ Run full type check: npx tsc --noEmit
□ Test all Zustand persist keys still hydrate correctly after schema changes
```

---

## 📦 NAMING CONVENTIONS

| Thing | Convention | Example |
|---|---|---|
| Component files | PascalCase | `ProductCard.tsx` |
| Client boundary files | PascalCase + Client suffix | `CartClient.tsx` |
| Store files | camelCase + use prefix | `useCartStore.ts` |
| Data/type files | camelCase | `products.ts`, `journal.ts` |
| Lib files | camelCase | `api.ts`, `adapter.ts` |
| Route segments | lowercase | `shop/`, `journal/`, `build/` |
| Dynamic segments | [camelCase] | `[id]`, `[slug]` |
| Constants | UPPER_SNAKE | `MAX_HAMPER_ITEMS` |
| CSS tokens | --velvet-*, --gilt-* | `--velvet-primary`, `--gilt-accent` |
| Zustand persist keys | velvet-* | `velvet-cart`, `velvet-wishlist` |

---

## 🚫 NEVER

```
Never use /pages router — App Router only
Never transform data in api.ts — adapter.ts only
Never pass RawProduct to any component — always adapt first
Never use any in TypeScript
Never use raw <img> — always BoutiqueImage
Never add 'use client' to layout.tsx
Never fetch data in a Client Component — pass as props from Server Component
Never hardcode colors or hex values — CSS tokens only
Never commit .env.local
Never skip SEOSchema on product or journal pages
Never create src/hooks/, src/types/, src/services/ before they are needed
Never store JWT in localStorage (when auth is added)
```

## ✅ ALWAYS

```
Always read existing files in a folder before adding to it
Always follow: Fetch → Adapt → Render → SEO → State
Always use BoutiqueImage for every visual
Always export generateMetadata from every page.tsx
Always add SEOSchema to product/[id] and journal/[slug] pages
Always keep adapter.ts as the single brand transform point
Always type all function inputs and outputs explicitly
Always add loading.tsx and error.tsx to routes with async data
Always keep 'use client' as deep in the tree as possible
Always use Zustand persist for cart and wishlist stores
```

---

## 🗃️ GIT CONVENTIONS

```
feat:     new feature
fix:      bug fix
chore:    config, deps, tooling
refactor: no behavior change
style:    tokens, Tailwind classes, formatting
docs:     documentation only
seo:      sitemap, metadata, JSON-LD changes

Branches:
  feat/hamper-builder-step2
  feat/journal-slug-page
  fix/cart-persistence-bug
  chore/migrate-api-to-express
  refactor/adapter-new-schema
  seo/product-jsonld
```

---

## 🚀 COMMANDS

```bash
# Dev
cd web && npm run dev            # localhost:3000

# Type check — run before every commit
npx tsc --noEmit

# Build check
npm run build

# Lint
npm run lint
```

---

## 🏛️ ARCHITECTURE PRINCIPLES (One-Line Reminders)

```
Adapter Pattern    → api.ts fetches, adapter.ts brands, components render
Source Agnostic    → switch backends by changing only api.ts + adapter.ts
Server First       → Server Components fetch, Client Components interact
State is Headless  → Zustand stores hold state, never fetch
SEO is Hardened    → every product and post has JSON-LD, every page has metadata
Resilience Built-in → loading.tsx + error.tsx on all async routes
Design is Tokenized → all colors, spacing, and type from tailwind.config.ts
```

---

*v3.0 — Velvet & Gilt Studio — web/ — Next.js 14/15 + TypeScript + Zustand → Express + MongoDB*