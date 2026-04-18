# Velvet & Gilt: Admin Dashboard Implementation Plan

This plan outlines the architecture and execution strategy for building a secure, high-end Administrative Portal for the Velvet & Gilt boutique.

## Goal
To create a dedicated `/admin` environment that allows authorized staff to manage products, orders, and clients without interfering with the customer-facing shop.

## User Review Required

> [!IMPORTANT]
> **Authentication Isolation**: The admin dashboard will live at `/admin` and will use the newly created `/api/auth/admin-login` endpoint. It will have its own dedicated layout and protection logic.
> **Design Aesthetic**: I propose a "Mayfair Minimalist" design—sophisticated, high-contrast (Deep Charcoal & Gold), and data-rich, distinct from the lighter customer shop.

## Proposed Changes

### 1. Frontend: Admin Infrastructure (Next.js)

#### [NEW] `src/app/admin/layout.tsx`
- **Auth Guard**: A high-order check that verifies the user role is `admin`. Non-admins are redirected.
- **Admin Shell**: A premium sidebar navigation containing:
  - **Insights**: Dashboard overview with key metrics.
  - **The Atelier**: Product inventory management.
  - **Orders**: Live order tracking and status management.
  - **Clients**: Customer relationship management.

#### [NEW] `src/app/admin/page.tsx` (Dashboard Overview)
- Key metrics visualization (Total Sales, Active Orders, New Clients).
- Recent activity feed.

#### [NEW] `src/app/admin/products/page.tsx`
- Management table for the boutique's product catalog.
- Support for Search, Filter, and quick Status toggles.

#### [NEW] `src/app/admin/products/[id]/edit/page.tsx` & `/new/page.tsx`
- High-fidelity forms for product metadata, pricing, and multi-image uploads.

---

### 2. Backend: Security & API Hardening (Node.js)

#### [MODIFY] `server/src/middleware/auth.middleware.ts`
- Implement an `isAdmin` middleware to restrict specific API routes.

#### [MODIFY] `server/src/routes/product.routes.ts`
- Secure all mutation routes (POST, PATCH, DELETE) with the new `isAdmin` check.

#### [NEW] `server/src/routes/order.routes.ts`
- Dedicated routes for order management, status updates, and administrative reporting.

---

## Phase 1: Authentication & Shell
1. Create the `isAdmin` middleware on the backend.
2. Build the `AdminGuard` component on the frontend.
3. Construct the `AdminLayout` with the Sidebar navigation.

## Phase 2: Product Management (The Atelier)
1. Build the product listing table.
2. Implement the Create/Edit forms.
3. Link the forms to the secured backend routes.

## Phase 3: Order Management & Insights
1. Implement the Orders table.
2. Build the order status update logic.
3. Integrate Dashboard analytics (Charts/Metrics).

---

## Verification Plan

### Automated Tests
- **Security Check**: Verify that a user with a `customer` role receives a 403 when trying to access `/admin` or calling admin API routes.
- **Build Integrity**: Run `npm run build` to ensure all new dynamic routes are valid.

### Manual Verification
- Log in as an admin and create a "Test Product".
- Verify the "Test Product" appears in the public `/shop`.
- Verify the "Test Product" can be edited and deleted only from the admin panel.
