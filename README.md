# NorthStar Store

A deploy-ready Next.js e-commerce storefront for NorthStar by Evan Wilson.

## Included

- Next.js App Router setup
- Tailwind CSS styling
- Premium automated storefront
- Trending product catalog
- Smart cart with automatic discounts
- Stripe Checkout API route
- Admin dashboard at `/admin`
- Success page at `/success`
- Environment variable template

## Local Setup

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open:

```text
http://localhost:3000
```

## Stripe Setup

Create a Stripe account and add your keys to `.env.local`:

```bash
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_your_key_here
STRIPE_SECRET_KEY=sk_test_your_key_here
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

For Vercel production, add the same variables in:

```text
Vercel Project → Settings → Environment Variables
```

Then set:

```bash
NEXT_PUBLIC_SITE_URL=https://your-vercel-domain.vercel.app
```

## Deploy to Vercel

1. Create a GitHub repo named `northstar-store`.
2. Upload this project.
3. Go to Vercel.
4. Click Add New Project.
5. Import the GitHub repo.
6. Add environment variables.
7. Click Deploy.

## Important Before Real Sales

Before accepting real orders, add:

- Real product supplier or inventory
- Real product images you own or have rights to use
- Refund policy
- Privacy policy
- Terms of service
- Shipping policy
- Sales tax settings
- Fulfillment workflow
- Customer support email
- Stripe live keys

## Admin Dashboard

Visit:

```text
/admin
```

The current admin dashboard is static and reads products from `lib/products.js`. For live product editing, connect a database such as Supabase, Neon, Firebase, or Shopify.
