# UMJAR MOLL — Luxury Ecommerce

A luxury black-and-gold ecommerce platform built with TanStack Start and deployed on Netlify. Features a curated product catalog, shopping cart, Stripe card payments, cryptocurrency payment options, and full multilingual support (English, French, Arabic with RTL layout).

## Key Technologies

| Layer | Technology |
|-------|------------|
| Framework | TanStack Start (React 19, TanStack Router v1) |
| Build | Vite 7 |
| Styling | Tailwind CSS 4 with custom luxury theme |
| Payments | Stripe Checkout + Crypto wallet display |
| i18n | Custom React Context (EN / FR / AR + RTL) |
| Cart | React Context with useState |
| Icons | Lucide React |
| Fonts | Playfair Display · Raleway · Noto Naskh Arabic |
| Deployment | Netlify |

## Running Locally

```bash
npm install
npm run dev       # Starts dev server on port 3000
```

For Stripe checkout to work, set the following environment variable:

```
STRIPE_SECRET_KEY=sk_test_...
```

## Features

- **Luxury Design** — Black (`#080808`) and gold (`#c9a84c`) palette, Playfair Display serif headings, ornamental details
- **Product Catalog** — 6 curated luxury products across Fragrance, Timepieces, Accessories, Jewellery, and Home categories
- **Shopping Cart** — Slide-out cart drawer with quantity controls, persisted in React state
- **Stripe Payments** — Secure card checkout via Stripe Checkout Sessions
- **Crypto Payments** — BTC, ETH, and USDT wallet display with copy-to-clipboard and approximate conversion
- **Multilingual** — English, French, Arabic; Arabic triggers full RTL layout
- **Mobile-First** — Responsive design with mobile navigation and optimised touch targets

## Project Structure

```
src/
├── components/
│   ├── BuyButton.tsx       # Buy Now / Add to Cart button
│   ├── CartDrawer.tsx      # Slide-out cart sidebar
│   ├── CryptoPayment.tsx   # Crypto payment modal
│   └── Header.tsx          # Fixed navigation bar
├── data/
│   └── products.ts         # Product catalog
├── lib/
│   ├── cart.tsx            # CartContext + CartProvider
│   ├── i18n.tsx            # LanguageContext + translations
│   └── stripe.ts           # Server functions for Stripe
├── routes/
│   ├── __root.tsx          # Root layout with providers
│   ├── index.tsx           # Homepage / product grid
│   ├── products/$productId.tsx
│   └── checkout/success.tsx | cancel.tsx
└── styles.css              # Tailwind 4 + luxury theme tokens
```
