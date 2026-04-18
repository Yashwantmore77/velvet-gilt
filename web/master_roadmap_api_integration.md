# Master Roadmap: The Dynamic Boutique 🥂✨

This roadmap outlines the complete transformation of **Velvet & Gilt** into a production-grade e-commerce platform using the **DummyJSON Ecosystem**.

---

## 🏛️ Phase 1: The Core Infrastructure
*Goal: Build the data-fetching engine and brand-alignment layer.*

*   **APIs Used**: Base URL Configuration.
*   **Target Files**: 
    - `[NEW] .env.local`
    - `[NEW] src/lib/api.ts` (Unified Fetcher)
    - `[NEW] src/lib/adapter.ts` (The Luxury Adapter)
*   **Key Deliverable**: A specialized "Luxury Adapter" that converts raw API data into "Velvet & Gilt" artisanal records (injecting unboxing contents, calligraphy scripts, and high-fidelity descriptions).

## 🛍️ Phase 2: The Living Catalog (Discovery)
*Goal: A high-performance, SEO-optimized Shop experience.*

*   **APIs Used**: `/products`, `/products/search`, `/products/categories`.
*   **Target Files**: 
    - `[MODIFY] src/app/shop/page.tsx` (Converted to Server Component)
    - `[NEW] src/components/Pagination.tsx`
    - `[NEW] src/components/ShopFilters.tsx`
*   **Key Deliverable**: Real-time **Search**, **Sorting** (Price/Newest), and **Numbered Pagination** via URL state (`?page=2&q=fragrance`).

## 📽️ Phase 3: The Artisanal Detail (Experience)
*Goal: Linking live data to the organic unboxing animation.*

*   **APIs Used**: `/products/{id}`.
*   **Target Files**: 
    - `[MODIFY] src/app/product/[id]/page.tsx` (Server Component)
    - `[MODIFY] src/app/product/[id]/ProductDetailClient.tsx`
*   **Key Deliverable**: The **3D Gift Box** now dynamically reveals the items returned by the API's "category" and "tags."

## 🗝️ Phase 4: The Private Concierge (Identity)
*Goal: Personalized boutique access.*

*   **APIs Used**: `/auth/login`, `/auth/me`, `/users/{id}`.
*   **Target Files**: 
    - `[NEW] src/lib/auth.ts`
    - `[NEW] src/app/login/page.tsx`
    - `[MODIFY] src/components/Header.tsx`
*   **Key Deliverable**: **Private Client Access**. Once logged in, the Header transitions from a generic icon to the user's **Artisanal Avatar** and personalized welcome message.

## 📰 Phase 5: The Storyteller (Editorial)
*Goal: A living brand voice and community reflections.*

*   **APIs Used**: `/posts`, `/quotes`.
*   **Target Files**: 
    - `[MODIFY] src/app/journal/page.tsx`
    - `[MODIFY] src/app/product/[id]/ProductDetailClient.tsx` (Reviews section)
*   **Key Deliverable**: A dynamic **Journal feed** of editorial style guides, and live "Client Reflections" (Reviews/Quotes) mapped to each product.

## 🛍️ Phase 6: The Seamless Bag (Persistence)
*Goal: Cross-device shopping bag synchronization.*

*   **APIs Used**: `/carts/user/{id}`, `/carts/add`.
*   **Target Files**: 
    - `[MODIFY] src/store/useCartStore.ts`
*   **Key Deliverable**: The user's shopping bag is now **Server-Synced**. If they log in on another device, their curated hamper selection follows them.

---

> [!TIP]
> **Product Grade Execution**: Every phase includes **Skeleton Loaders** and **Error Boundaries** to ensure the "Velvet & Gilt" experience remains liquid-smooth even if the network is interrupted.

**[View the Live Progress Task 🥂🛒](file:///C:/Users/Lenovo/.gemini/antigravity/brain/8a201fd0-3be5-4580-b61f-3ee28f82b628/task_api_integration.md)**
