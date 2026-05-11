import Stripe from 'stripe';
import { products } from '@/lib/products';

export async function POST(request) {
  try {
    const secretKey = process.env.STRIPE_SECRET_KEY;
    if (!secretKey || secretKey.includes('replace_me')) {
      return Response.json({ error: 'Stripe is not configured. Add STRIPE_SECRET_KEY to .env.local or Vercel environment variables.' }, { status: 500 });
    }

    const stripe = new Stripe(secretKey);
    const { items } = await request.json();

    if (!Array.isArray(items) || items.length === 0) {
      return Response.json({ error: 'Cart is empty.' }, { status: 400 });
    }

    const lineItems = items.map((item) => {
      const product = products.find((candidate) => candidate.id === item.id);
      if (!product) throw new Error(`Invalid product: ${item.id}`);
      return {
        quantity: Math.max(1, Number(item.quantity) || 1),
        price_data: {
          currency: 'usd',
          unit_amount: product.price,
          product_data: {
            name: product.name,
            description: `${product.category} · ${product.badge}`,
            images: [product.image]
          }
        }
      };
    });

    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
    const session = await stripe.checkout.sessions.create({
      mode: 'payment',
      line_items: lineItems,
      shipping_address_collection: { allowed_countries: ['US', 'CA'] },
      success_url: `${siteUrl}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${siteUrl}/`
    });

    return Response.json({ sessionId: session.id, url: session.url });
  } catch (error) {
    return Response.json({ error: error.message || 'Unable to create checkout session.' }, { status: 500 });
  }
}
