'use client';

import { useEffect, useMemo, useState } from 'react';
import { loadStripe } from '@stripe/stripe-js';
import { Crown, Flame, Heart, Minus, Plus, Search, ShoppingBag, Star, Timer, Trash2, Truck, Wand2, X, Zap } from 'lucide-react';
import { products, formatMoney } from '@/lib/products';

const stripePromise = process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY
  ? loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY)
  : null;

function formatTime(seconds) {
  const minutes = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export default function Storefront() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [cartOpen, setCartOpen] = useState(false);
  const [cart, setCart] = useState([]);
  const [featuredIndex, setFeaturedIndex] = useState(0);
  const [dealSeconds, setDealSeconds] = useState(900);
  const [checkoutMessage, setCheckoutMessage] = useState('');

  useEffect(() => {
    const rotate = setInterval(() => setFeaturedIndex((index) => (index + 1) % products.length), 3500);
    return () => clearInterval(rotate);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => setDealSeconds((seconds) => (seconds <= 0 ? 900 : seconds - 1)), 1000);
    return () => clearInterval(timer);
  }, []);

  const categories = ['All', ...Array.from(new Set(products.map((p) => p.category)))];
  const featured = products[featuredIndex];

  const filteredProducts = useMemo(() => {
    return products
      .filter((product) => {
        const text = `${product.name} ${product.category} ${product.badge}`.toLowerCase();
        return text.includes(query.toLowerCase()) && (category === 'All' || product.category === category);
      })
      .sort((a, b) => b.trendScore - a.trendScore);
  }, [query, category]);

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const autoDiscount = subtotal > 15000 ? Math.round(subtotal * 0.1) : 0;
  const shipping = subtotal === 0 || subtotal > 7500 ? 0 : 795;
  const total = subtotal + shipping - autoDiscount;
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);

  const recommended = products
    .filter((product) => !cart.some((item) => item.id === product.id))
    .sort((a, b) => b.trendScore - a.trendScore)
    .slice(0, 3);

  function addToCart(product) {
    setCart((items) => {
      const existing = items.find((item) => item.id === product.id);
      if (existing) return items.map((item) => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      return [...items, { ...product, quantity: 1 }];
    });
    setCartOpen(true);
  }

  function changeQty(id, amount) {
    setCart((items) => items.map((item) => item.id === id ? { ...item, quantity: Math.max(1, item.quantity + amount) } : item));
  }

  async function checkout() {
    setCheckoutMessage('Creating secure checkout...');
    try {
      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ items: cart.map(({ id, quantity }) => ({ id, quantity })) })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Checkout failed');
      const stripe = await stripePromise;
      if (!stripe) {
        window.location.href = data.url;
        return;
      }
      await stripe.redirectToCheckout({ sessionId: data.sessionId });
    } catch (error) {
      setCheckoutMessage(error.message);
    }
  }

  return (
    <div className="min-h-screen bg-frost text-north">
      <header className="sticky top-0 z-40 border-b border-black/10 bg-frost/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-north text-star shadow-glow"><Crown /></div>
            <div><p className="text-2xl font-black">NorthStar</p><p className="text-xs font-bold uppercase tracking-[0.22em] text-neutral-500">Evan Wilson’s automated marketplace</p></div>
          </div>
          <button onClick={() => setCartOpen(true)} className="rounded-full bg-north px-5 py-3 font-black text-white"><ShoppingBag className="mr-2 inline h-4 w-4" />Cart ({count})</button>
        </div>
      </header>

      <main>
        <section className="mx-auto grid max-w-7xl gap-10 px-5 py-14 lg:grid-cols-2 lg:py-20">
          <div className="flex flex-col justify-center">
            <div className="mb-5 w-fit rounded-full border bg-white px-4 py-2 text-sm font-black"><Wand2 className="mr-2 inline h-4 w-4" /> Automated trending store</div>
            <h1 className="text-5xl font-black leading-none tracking-tight sm:text-7xl">NorthStar finds what people want next.</h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-neutral-600">A premium, automated storefront with rotating products, smart cart recommendations, automatic discounts, Stripe checkout, and admin visibility.</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href="#products" className="rounded-full bg-north px-8 py-4 text-center font-black text-white">Shop trending products</a>
              <button onClick={() => addToCart(featured)} className="rounded-full border bg-white px-8 py-4 font-black">Auto-add featured item</button>
            </div>
          </div>
          <div className="relative overflow-hidden rounded-[2rem] bg-north shadow-2xl">
            <img src={featured.image} alt={featured.name} className="h-[520px] w-full object-cover opacity-90" />
            <div className="absolute left-5 top-5 rounded-full bg-white px-4 py-2 text-sm font-black"><Flame className="mr-1 inline h-4 w-4" /> Auto-featured</div>
            <div className="absolute right-5 top-5 rounded-full bg-north px-4 py-2 text-sm font-black text-white"><Timer className="mr-1 inline h-4 w-4" /> {formatTime(dealSeconds)}</div>
            <div className="absolute bottom-5 left-5 right-5 rounded-3xl bg-white/95 p-5 shadow-2xl backdrop-blur">
              <p className="text-sm font-black uppercase tracking-[0.18em] text-neutral-500">Live drop</p>
              <h2 className="mt-1 text-3xl font-black">{featured.name}</h2>
              <p className="mt-1 text-neutral-600">Trend score {featured.trendScore} · {featured.stock}</p>
            </div>
          </div>
        </section>

        <section className="mx-auto grid max-w-7xl gap-4 px-5 pb-10 md:grid-cols-3">
          {[['Auto Free Shipping', 'Applied over $75', Truck], ['Auto Discounts', '10% off over $150', Zap], ['Smart Cart', 'Recommendations update live', Wand2]].map(([title, text, Icon]) => (
            <div key={title} className="rounded-3xl bg-white p-6 shadow-sm"><Icon className="mb-4 h-7 w-7" /><h3 className="font-black">{title}</h3><p className="mt-1 text-neutral-600">{text}</p></div>
          ))}
        </section>

        <section id="products" className="mx-auto max-w-7xl px-5 py-12">
          <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div><p className="text-sm font-black uppercase tracking-[0.22em] text-neutral-500"><Flame className="mr-2 inline h-4 w-4" /> Trending products</p><h2 className="mt-2 text-4xl font-black">Live product feed</h2></div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="relative"><Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" /><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search products" className="h-12 rounded-full border bg-white pl-11 pr-4 outline-none" /></div>
              <select value={category} onChange={(e) => setCategory(e.target.value)} className="h-12 rounded-full border bg-white px-4 font-bold outline-none">{categories.map((cat) => <option key={cat}>{cat}</option>)}</select>
            </div>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product) => (
              <div key={product.id} className="overflow-hidden rounded-[1.75rem] bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-2xl">
                <div className="relative aspect-square overflow-hidden"><img src={product.image} alt={product.name} className="h-full w-full object-cover" /><div className="absolute left-3 top-3 rounded-full bg-north px-3 py-1 text-xs font-black text-white">{product.badge}</div><button className="absolute right-3 top-3 rounded-full bg-white/90 p-3"><Heart className="h-4 w-4" /></button></div>
                <div className="p-5"><div className="mb-2 flex justify-between"><span className="text-xs font-black uppercase tracking-wider text-neutral-500">{product.category}</span><span className="font-black"><Star className="inline h-4 w-4" /> {product.rating}</span></div><h3 className="text-xl font-black">{product.name}</h3><p className="mt-1 text-sm text-neutral-500">{product.reviews.toLocaleString()} reviews · Trend score {product.trendScore}</p><div className="mt-5 flex items-end justify-between"><div><span className="text-2xl font-black">{formatMoney(product.price)}</span><span className="ml-2 text-sm font-bold text-neutral-400 line-through">{formatMoney(product.oldPrice)}</span></div><span className="text-xs font-bold text-neutral-500">{product.stock}</span></div><button onClick={() => addToCart(product)} className="mt-5 w-full rounded-full bg-north py-3 font-black text-white">Add to cart</button></div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {cartOpen && (
        <aside className="fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col bg-white shadow-2xl">
          <div className="flex items-center justify-between border-b p-5"><div><h2 className="text-2xl font-black">Smart Cart</h2><p className="text-sm text-neutral-500">Savings update automatically.</p></div><button onClick={() => setCartOpen(false)} className="rounded-full bg-neutral-100 p-3"><X /></button></div>
          <div className="flex-1 overflow-auto p-5">
            {cart.length === 0 ? <p className="mt-20 text-center text-neutral-500">Your cart is empty.</p> : <div className="space-y-4">{cart.map((item) => <div key={item.id} className="flex gap-4 rounded-3xl border p-3"><img src={item.image} alt={item.name} className="h-24 w-24 rounded-2xl object-cover" /><div className="flex-1"><h3 className="font-black">{item.name}</h3><p className="text-sm font-bold text-neutral-500">{formatMoney(item.price)}</p><div className="mt-3 flex justify-between"><div className="flex items-center gap-2"><button onClick={() => changeQty(item.id, -1)}><Minus className="h-4 w-4" /></button><span className="font-black">{item.quantity}</span><button onClick={() => changeQty(item.id, 1)}><Plus className="h-4 w-4" /></button></div><button onClick={() => setCart((items) => items.filter((i) => i.id !== item.id))}><Trash2 className="h-4 w-4" /></button></div></div></div>)}</div>}
            {cart.length > 0 && <div className="mt-6 rounded-3xl bg-frost p-4"><p className="mb-3 font-black">Smart recommendations</p>{recommended.map((product) => <button key={product.id} onClick={() => addToCart(product)} className="mb-2 flex w-full items-center gap-3 rounded-2xl bg-white p-2 text-left"><img src={product.image} alt={product.name} className="h-12 w-12 rounded-xl object-cover" /><span className="flex-1 text-sm font-black">{product.name}</span><Plus className="h-4 w-4" /></button>)}</div>}
          </div>
          <div className="border-t p-5"><div className="space-y-2 text-sm font-bold"><div className="flex justify-between"><span>Subtotal</span><span>{formatMoney(subtotal)}</span></div><div className="flex justify-between"><span>Auto discount</span><span>-{formatMoney(autoDiscount)}</span></div><div className="flex justify-between"><span>Shipping</span><span>{shipping === 0 ? 'FREE' : formatMoney(shipping)}</span></div><div className="flex justify-between border-t pt-3 text-xl font-black"><span>Total</span><span>{formatMoney(total)}</span></div></div><button onClick={checkout} disabled={!cart.length} className="mt-5 w-full rounded-full bg-north py-4 font-black text-white disabled:opacity-50">Secure Stripe checkout</button>{checkoutMessage && <p className="mt-3 text-sm font-bold text-neutral-500">{checkoutMessage}</p>}</div>
        </aside>
      )}
    </div>
  );
}
