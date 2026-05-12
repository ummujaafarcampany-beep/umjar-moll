# AGENTS.md — UMJAR MOLL Ecommerce

This document is the architectural reference for AI agents working on this codebase.

## Project Overview

UMJAR MOLL is a luxury ecommerce site built on TanStack Start (file-based routing, server functions) and deployed on Netlify. It sells high-end products with Stripe card checkout and cryptocurrency payment options, in English, French, and Arabic.

## Directory Structure

```
src/
├── components/
│   ├── BuyButton.tsx       # Polymorphic — variant="primary" (Stripe), variant="cart" (add to cart)
│   ├── CartDrawer.tsx      # Full-height slide-out cart; pulls from CartContext
│   ├── CryptoPayment.tsx   # Modal — shows BTC/ETH/USDT wallets + copy-to-clipboard
│   └── Header.tsx          # Fixed top bar; language switcher + cart icon badge
├── data/
│   └── products.ts         # Static product catalog (Product interface + array)
├── lib/
│   ├── cart.tsx            # CartContext/CartProvider — items, addItem, removeItem, updateQuantity, total, count, isOpen
│   ├── i18n.tsx            # LanguageContext/LanguageProvider — lang, setLang, t(), dir
│   └── stripe.ts           # Server functions: getStripeEnabled(), createCheckoutSession()
├── routes/
│   ├── __root.tsx          # Wraps tree in LanguageProvider + CartProvider; renders Header, CartDrawer, Footer
│   ├── index.tsx           # Hero section + product grid; uses ProductCard sub-component
│   ├── products/$productId.tsx  # Product detail; related products strip at bottom
│   └── checkout/
│       ├── success.tsx     # Post-Stripe success page
│       └── cancel.tsx      # Post-Stripe cancel page
└── styles.css              # Tailwind 4 with @theme tokens for gold/obsidian palette + utility classes
```

## Key Concepts

### State Management
- **Cart**: `src/lib/cart.tsx` — React Context. Cart items live in memory; cleared on page refresh. Providers are mounted once in `__root.tsx`.
- **Language**: `src/lib/i18n.tsx` — React Context. `t(key)` returns the string for the active language. Setting `lang = 'ar'` also applies `dir="rtl"` to the wrapper div.

### Routing
File-based routing via TanStack Router. `__root.tsx` uses `component` pattern with an `<Outlet />`. API routes are `.ts` files (not `.tsx`).

### Payments
- **Stripe**: `createCheckoutSession` is a TanStack server function (POST). It takes a single `productId`. Cart checkout calls it with the first item (multi-item Stripe support can be added by extending the server function to accept line items).
- **Crypto**: UI-only. Wallet addresses in `CryptoPayment.tsx` are static placeholders. No actual payment processing occurs.

### Styling
Tailwind CSS 4 with custom `@theme` tokens in `styles.css`:
- `--color-gold: #c9a84c` → use as `text-gold`, `bg-gold`, `border-gold`
- `--color-obsidian: #080808` → site background
- `--color-pearl: #f5f0e8` → primary text
- `--color-muted: #8a8278` → secondary/caption text
- Utility classes: `.btn-gold`, `.btn-ghost-gold`, `.luxury-card`, `.gold-divider`, `.gold-shimmer`, `.luxury-badge`
- Fonts loaded from Google Fonts in `styles.css`: Playfair Display (serif headings), Raleway (body), Noto Naskh Arabic (Arabic)

### Multilingual
Three locales: `en`, `fr`, `ar`. All UI strings go through `t(key: TranslationKey)`. Adding a new string requires updating the `translations` object in `src/lib/i18n.tsx` for all three languages. Arabic sets `dir="rtl"` on a wrapper div, which cascades naturally through Tailwind's flexbox/grid utilities.

## Coding Conventions

- **TypeScript strict mode** — no `any`, use type imports
- **Path alias** — `@/` maps to `src/`
- **No comments** on obvious code; comments only for non-obvious constraints
- **Components**: PascalCase files; co-located in `src/components/`
- **Server functions** live in `src/lib/*.ts` files (never in `.tsx` route files directly)
- **No Zustand** — React Context is used for cart and i18n global state

## Environment Variables

| Variable | Required | Purpose |
|----------|----------|---------|
| `STRIPE_SECRET_KEY` | For card payments | Stripe secret key |
| `SITE_URL` | Optional | Overrides Stripe redirect base URL |

## Non-Obvious Decisions

- The `LanguageProvider` wraps a `<div dir={dir} lang={lang}>` instead of mutating `<html>` attributes to avoid SSR hydration mismatches with TanStack Start's shell component pattern.
- `BuyButton` accepts either a full `product` object or just a `productId` for backward compatibility.
- Crypto wallet addresses in `CryptoPayment.tsx` are hardcoded placeholders — replace with real addresses before going live.
- The marquee animation on the homepage is pure CSS (`@keyframes marquee`) with content duplicated in JSX to create a seamless loop.
