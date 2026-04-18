# Master Roadmap: Google Stitch to Next.js Migration

This document outlines the overarching project plan we are executing to transform the original "Custom Hamper Gifts" Google Stitch project into a production-ready Next.js application.

The original Google Stitch project features **29 unique screens**. We have successfully migrated the Core Shopping loop, and have structured the remaining screens into logical phases.

---

## ✅ Phase 1: Foundation & Setup
**Goal:** Initialize the Next.js ecosystem and establish the design system.
1. **Next.js Initialization:** Set up App Router, TypeScript, Tailwind CSS.
2. **Design System Integration:** Mapped Stitch tokens (e.g. `surface: #fff8f8`, `primary: #9e2016`) from the "Gift Hamper Website - Complete Design Brief".
3. **Typography Engine:** Integrated `Newsreader`, `Be Vietnam Pro`, `Dancing Script`, and `DM Mono`.

---

## ✅ Phase 2: Core E-Commerce Visuals
**Goal:** Migrate the core shopping loop layouts from Stitch HTML to React structuring.
- `Homepage`
- `Shop Catalog` 
- `Product Detail`
- `Hamper Builder`
- `Shopping Cart`
- `Secure Checkout`
- `Order Confirmed`

---

## ✅ Phase 3: Core Interactivity & Zustand
**Goal:** Breathe life into the Core Visuals with a real-time data layer.
- Extracted global mock `products.ts`.
- Integrated `useCartStore` (persistence, cart additions, quantity toggling).
- Integrated `useBuilderStore` (Hamper customization logic syncing directly to the global cart).
- Built interactive `"use client"` checkout calculators balancing NextJS static routes.

---

## ✅ Phase 4: Authentication & Account Management
**Goal:** Build the complete user lifecycle paths incorporating the Auth UI screens.
- `Login & Sign Up` (Landing logic).
- `Sign Up - Join the Family`
- `Forgot Password - Velvet & Gilt`
- `Reset Password - Velvet & Gilt`
- `Change Password - Velvet & Gilt`
- `My Account Dashboard` (User hub for viewing details and past orders).

---

## ⏭️ Phase 5: The "Gift Finder" Quiz Engine *(Skipped)*
**Goal:** Migrate the specialized guided gifting experience.
- Deferred — will be implemented at a later stage if required.

---

## ✅ Phase 6: Post-Purchase & Retention
**Goal:** Migrate customer tracking and save-for-later functionality.
- `Order Tracking` / `Order Tracking - Track Your Gift`
- `Wishlist - Saved with Love` (Requires a new Zustand `useWishlistStore`).

---

## ✅ Phase 7: Utility, Info, & Policy Pages
**Goal:** Build out the sprawling static content to secure maximum SEO density and customer trust.
**Brand Story & Support:**
- `About Us - Velvet & Gilt`
- `Contact Us - Velvet & Gilt`  ✅ Added
- `FAQ - Frequently Asked Questions`
- `Reviews & Testimonials - The Wall of Love`
- `404 - Page Not Found`  ✅ Added

**Legal & Logistics:**
- `Return & Refund Policy`
- `Terms & Conditions`
- `Privacy Policy - Velvet & Gilt`
- `Shipping & Delivery Policy`

**Also completed:**
- `Journal / The Gilded Chronicles` (listing + article template)

---

## ⏳ Phase 8: Final Backend Integration
**Goal:** Swap out `products.ts` and dummy-payment forms for real APIs (e.g., Sanity CMS, Stripe Integration, NextAuth.js).

