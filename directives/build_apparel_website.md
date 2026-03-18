# Directive: Build SBG Apparel Website

## Objective
Build and maintain the sbgapparel.com e-commerce website — a Christian-based apparel store (Saved By God) with full cart and Stripe checkout functionality.

## Tech Stack
- **Frontend**: Next.js 14 (App Router) + React + Tailwind CSS
- **Payments**: Stripe Checkout (hosted)
- **Product data**: Static JSON at `frontend/data/products.json`
- **State**: React Context API for cart
- **No separate backend** — Next.js API routes handle all server logic

## Key Files
- `frontend/app/layout.tsx` — Root layout wrapping all pages with Navbar + Footer + CartProvider
- `frontend/app/page.tsx` — Home page
- `frontend/app/shop/page.tsx` — Shop with category filters
- `frontend/app/product/[slug]/page.tsx` — Product detail page
- `frontend/app/api/checkout/route.ts` — Stripe Checkout session creation
- `frontend/context/CartContext.tsx` — Global cart state (add, remove, update qty, clear)
- `frontend/data/products.json` — All product catalog data
- `frontend/components/CartDrawer.tsx` — Slide-out cart UI

## Environment Variables
Store in `frontend/.env.local`:
```
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```
For production: update `NEXT_PUBLIC_SITE_URL` to `https://sbgapparel.com`

## Product Schema
Each product in `products.json`:
```json
{
  "id": "unique-id",
  "slug": "url-slug",
  "name": "Product Name",
  "category": "tees | hoodies | hats | accessories",
  "price": 3500,         // in cents (USD)
  "priceDisplay": "$35.00",
  "sizes": ["S", "M", "L", "XL", "XXL"],
  "description": "Faith-themed product description",
  "stripePriceId": "price_...",  // Stripe Price ID when live
  "images": ["/images/products/product-slug.jpg"],
  "featured": true | false,
  "tags": ["bestseller", "new"]
}
```

## Adding New Products
1. Add entry to `frontend/data/products.json`
2. Create/upload product images to `frontend/public/images/products/`
3. Create Stripe Product + Price in Stripe Dashboard
4. Update `stripePriceId` field in JSON
5. Run `npm run dev` to verify product appears correctly

## Stripe Checkout Flow
1. User clicks "Checkout" in CartDrawer
2. POST to `/api/checkout` with cart items array
3. API route creates Stripe Checkout Session
4. User redirected to Stripe hosted checkout
5. On success: redirect to `/success` page
6. On cancel: redirect back to `/shop`

## Deployment Notes
- Deploy frontend to Vercel: `vercel --prod` from `frontend/`
- Set environment variables in Vercel project settings
- Add `sbgapparel.com` domain in Vercel dashboard
- Switch Stripe keys from `pk_test_/sk_test_` to `pk_live_/sk_live_` for production

## Common Issues & Solutions
- **Stripe webhook issues**: Add webhook endpoint in Stripe Dashboard → `https://sbgapparel.com/api/webhook`
- **Image optimization**: Use `next/image` with proper `width` and `height` props
- **Cart persistence**: Currently session-only (localStorage can be added if needed)
- **Category filter not working**: Check that product `category` field matches filter keys exactly (lowercase)

## Brand Context
See `brand-guidelines.md` in project root for:
- Color palette (black & white minimal)
- Typography (Inter, Google Fonts)
- Brand voice and scripture anchors
- Button and layout patterns
