'use client';

import { useState } from 'react';
import {
  Search,
  Heart,
  ShoppingCart,
  Info,
  MessageCircle,
  Camera,
  MapPin,
  X,
  Plus,
  Minus,
  CheckCircle2,
  Clock,
  Sparkles,
  History,
} from 'lucide-react';
import StudioShell from '@/components/StudioShell';
import { useStudio } from '@/context/StudioContext';
import { CATEGORY_LABELS } from '@/lib/translations';
import { ProductCategory, ProductListing } from '@/lib/types';

const CATEGORIES: Array<ProductCategory | 'all'> = [
  'all',
  'masala',
  'diwali_faral',
  'pickles_snacks',
  'tailoring',
  'handicrafts',
  'beauty_services',
  'tutoring_freelance',
  'other',
];

export default function BuyMarketplacePage() {
  const {
    language,
    communityListings,
    wishlist,
    toggleWishlist,
    cart,
    addToCart,
    updateCartQty,
    orders,
    placeOrder,
  } = useStudio();

  const catLabels = CATEGORY_LABELS[language];
  const [viewTab, setViewTab] = useState<'shop' | 'wishlist' | 'orders'>('shop');
  const [categoryFilter, setCategoryFilter] = useState<ProductCategory | 'all'>('all');
  const [sortBy, setSortBy] = useState<'newest' | 'price_asc' | 'price_desc'>('newest');
  const [query, setQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState<ProductListing | null>(null);
  const [showCart, setShowCart] = useState(false);

  // Checkout fields
  const [buyerName, setBuyerName] = useState('');
  const [buyerPhone, setBuyerPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [orderPlacedBanner, setOrderPlacedBanner] = useState('');

  const baseList =
    viewTab === 'wishlist'
      ? communityListings.filter((i) => wishlist.includes(i.id))
      : communityListings;

  const filtered = baseList
    .filter((item) => {
      const matchCat = categoryFilter === 'all' || item.category === categoryFilter;
      const q = query.trim().toLowerCase();
      const matchQ =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.sellerName.toLowerCase().includes(q);
      return matchCat && matchQ;
    })
    .sort((a, b) => {
      if (sortBy === 'price_asc') return a.price - b.price;
      if (sortBy === 'price_desc') return b.price - a.price;
      return b.createdAt.localeCompare(a.createdAt);
    });

  const cartTotal = cart.reduce((s, c) => s + c.price * c.quantity, 0);

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (!buyerName.trim() || !buyerPhone.trim() || cart.length === 0) return;
    const ord = placeOrder(buyerName.trim(), buyerPhone.trim(), notes.trim());
    setBuyerName('');
    setBuyerPhone('');
    setNotes('');
    setShowCart(false);
    setOrderPlacedBanner(`Order ${ord.orderNumber} placed! You can also message the seller on WhatsApp.`);
    setTimeout(() => setOrderPlacedBanner(''), 5000);
  };

  return (
    <StudioShell>
      <div className="space-y-5">
        {/* Top Bar: Shop / Wishlist / Orders + Cart Button */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setViewTab('shop')}
              className={`rounded-xl px-4 py-2 text-xs font-bold ${
                viewTab === 'shop'
                  ? 'bg-[#5B2146] text-white'
                  : 'border border-[#EADFD7] bg-white text-[#4A3542]'
              }`}
            >
              Discover & Buy
            </button>
            <button
              type="button"
              onClick={() => setViewTab('wishlist')}
              className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold ${
                viewTab === 'wishlist'
                  ? 'bg-[#5B2146] text-white'
                  : 'border border-[#EADFD7] bg-white text-[#4A3542]'
              }`}
            >
              <Heart className="h-3.5 w-3.5" />
              Wishlist ({wishlist.length})
            </button>
            <button
              type="button"
              onClick={() => setViewTab('orders')}
              className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold ${
                viewTab === 'orders'
                  ? 'bg-[#5B2146] text-white'
                  : 'border border-[#EADFD7] bg-white text-[#4A3542]'
              }`}
            >
              <History className="h-3.5 w-3.5" />
              Order History ({orders.length})
            </button>
          </div>

          <button
            type="button"
            onClick={() => setShowCart(true)}
            className="inline-flex items-center gap-2 rounded-xl bg-[#D96B43] px-4 py-2 text-xs font-extrabold text-white shadow-xs hover:opacity-95"
          >
            <ShoppingCart className="h-4 w-4" />
            Cart ({cart.reduce((s, c) => s + c.quantity, 0)}) • ₹{cartTotal}
          </button>
        </div>

        {orderPlacedBanner && (
          <div className="flex items-center gap-2 rounded-xl bg-emerald-50 p-3 text-xs font-bold text-[#4F7762]">
            <CheckCircle2 className="h-4 w-4" />
            {orderPlacedBanner}
          </div>
        )}

        {viewTab === 'orders' ? (
          <section className="space-y-3 rounded-2xl border border-[#EADFD7] bg-white p-5 shadow-xs">
            <h2 className="text-base font-extrabold text-[#2A1A24]">Your Order History</h2>
            {orders.length === 0 ? (
              <p className="text-xs text-[#7D6673]">No orders placed yet.</p>
            ) : (
              orders.map((ord) => (
                <div
                  key={ord.id}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#EADFD7] bg-[#FAF7F2]/60 p-4 text-xs"
                >
                  <div>
                    <p className="font-extrabold text-[#2A1A24]">{ord.orderNumber}</p>
                    <p className="text-[#7D6673]">
                      {ord.items.map((i) => `${i.title} × ${i.quantity}`).join(', ')}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-extrabold text-[#5B2146]">₹{ord.totalAmount}</p>
                    <span className="rounded-full bg-white px-2 py-0.5 text-[10px] font-bold uppercase text-[#D96B43]">
                      {ord.status}
                    </span>
                  </div>
                </div>
              ))
            )}
          </section>
        ) : (
          <>
            {/* Search & Sort */}
            <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-[#EADFD7] bg-white p-4 shadow-xs">
              <div className="relative min-w-[220px] flex-1">
                <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-[#7D6673]" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search Kala Masala, Diwali Faral, Tailoring..."
                  className="w-full rounded-xl border border-[#EADFD7] bg-[#FAF7F2] py-2 pl-9 pr-3 text-sm focus:border-[#5B2146] focus:bg-white focus:outline-none"
                />
              </div>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as 'newest' | 'price_asc' | 'price_desc')}
                className="rounded-xl border border-[#EADFD7] bg-[#FAF7F2] px-3 py-2 text-xs font-bold text-[#5B2146]"
              >
                <option value="newest">Newest First</option>
                <option value="price_asc">Price: Low to High</option>
                <option value="price_desc">Price: High to Low</option>
              </select>
            </div>

            {/* Category Pills */}
            <div className="flex gap-2 overflow-x-auto pb-1">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategoryFilter(cat)}
                  className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                    categoryFilter === cat
                      ? 'bg-[#5B2146] text-white'
                      : 'border border-[#EADFD7] bg-white text-[#4A3542] hover:bg-[#FAF7F2]'
                  }`}
                >
                  {catLabels[cat]}
                </button>
              ))}
            </div>

            {/* Products Grid */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((item) => {
                const isFav = wishlist.includes(item.id);
                return (
                  <div
                    key={item.id}
                    className="flex flex-col justify-between rounded-2xl border border-[#EADFD7] bg-white p-4 shadow-xs transition hover:-translate-y-0.5 hover:shadow-md"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="rounded-full bg-[#FAF7F2] px-2.5 py-0.5 text-[11px] font-bold text-[#5B2146]">
                          {catLabels[item.category]}
                        </span>
                        <button
                          type="button"
                          onClick={() => toggleWishlist(item.id)}
                          className={`rounded-full p-1.5 ${
                            isFav ? 'text-rose-600' : 'text-[#7D6673] hover:text-rose-600'
                          }`}
                          aria-label="Toggle wishlist"
                        >
                          <Heart className={`h-4 w-4 ${isFav ? 'fill-rose-600' : ''}`} />
                        </button>
                      </div>

                      <h3 className="mt-2 text-base font-extrabold text-[#2A1A24]">{item.title}</h3>
                      <p className="mt-0.5 text-base font-extrabold text-[#D96B43]">
                        ₹{item.price}{' '}
                        <span className="text-xs font-medium text-[#7D6673]">/ {item.unit}</span>
                      </p>
                      <p className="mt-2 line-clamp-2 text-xs text-[#4A3542]">{item.description}</p>

                      <div className="mt-2.5 flex flex-wrap items-center gap-2 text-[11px] text-[#7D6673]">
                        <span className="font-semibold text-[#2A1A24]">{item.sellerName}</span>
                        <span className="inline-flex items-center gap-0.5">
                          <MapPin className="h-3 w-3" />
                          {item.city}
                        </span>
                      </div>
                    </div>

                    <div className="mt-4 space-y-2">
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => setSelectedProduct(item)}
                          className="inline-flex flex-1 items-center justify-center gap-1 rounded-xl border border-[#EADFD7] bg-[#FAF7F2] px-3 py-2 text-xs font-bold text-[#5B2146]"
                        >
                          <Info className="h-3.5 w-3.5" />
                          Product Info
                        </button>
                        <button
                          type="button"
                          onClick={() => addToCart(item)}
                          className="inline-flex flex-1 items-center justify-center gap-1 rounded-xl bg-[#5B2146] px-3 py-2 text-xs font-bold text-white hover:bg-[#431633]"
                        >
                          <ShoppingCart className="h-3.5 w-3.5" />
                          Add to Cart
                        </button>
                      </div>

                      <div className="flex gap-2">
                        {item.whatsappNumber && (
                          <a
                            href={`https://wa.me/${item.whatsappNumber.replace(/\D/g, '')}?text=${encodeURIComponent(
                              `Namaste! I saw "${item.title}" (₹${item.price}/${item.unit}) on AIHer Studio.`
                            )}`}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex flex-1 items-center justify-center gap-1 rounded-xl bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-emerald-700"
                          >
                            <MessageCircle className="h-3.5 w-3.5" />
                            WhatsApp
                          </a>
                        )}
                        {item.instagramUrl && (
                          <a
                            href={item.instagramUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center justify-center gap-1 rounded-xl bg-gradient-to-r from-fuchsia-600 to-[#D96B43] px-3 py-1.5 text-xs font-bold text-white"
                          >
                            <Camera className="h-3.5 w-3.5" />
                            Instagram
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        )}

        {/* Product Info Modal */}
        {selectedProduct && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
            onClick={() => setSelectedProduct(null)}
          >
            <div
              className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between border-b border-[#EADFD7] pb-3">
                <div>
                  <span className="rounded-full bg-[#FAF7F2] px-2.5 py-0.5 text-[11px] font-bold text-[#5B2146]">
                    {catLabels[selectedProduct.category]}
                  </span>
                  <h3 className="mt-1.5 text-lg font-extrabold text-[#2A1A24]">
                    {selectedProduct.title}
                  </h3>
                  <p className="text-base font-extrabold text-[#D96B43]">
                    ₹{selectedProduct.price} / {selectedProduct.unit}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProduct(null)}
                  className="rounded-lg p-1 text-[#7D6673] hover:bg-[#FAF7F2]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="mt-4 space-y-3 text-xs text-[#4A3542]">
                <p className="text-sm">{selectedProduct.description}</p>
                {selectedProduct.ingredients && (
                  <div className="rounded-xl bg-[#FAF7F2] p-3">
                    <p className="flex items-center gap-1 font-bold text-[#5B2146]">
                      <Sparkles className="h-3.5 w-3.5 text-[#D96B43]" />
                      Ingredients / Details
                    </p>
                    <p className="mt-1">{selectedProduct.ingredients}</p>
                    {selectedProduct.allergens && (
                      <p className="mt-1 text-[#7D6673]">Allergens: {selectedProduct.allergens}</p>
                    )}
                  </div>
                )}
                {(selectedProduct.shelfLife || selectedProduct.deliveryOrServiceOptions) && (
                  <div className="rounded-xl bg-[#FAF7F2] p-3">
                    <p className="flex items-center gap-1 font-bold text-[#5B2146]">
                      <Clock className="h-3.5 w-3.5 text-[#4F7762]" />
                      Shelf Life & Delivery
                    </p>
                    <p className="mt-1">
                      {[selectedProduct.shelfLife, selectedProduct.deliveryOrServiceOptions]
                        .filter(Boolean)
                        .join(' • ')}
                    </p>
                  </div>
                )}
                <p>
                  Seller: <strong>{selectedProduct.sellerName}</strong> ({selectedProduct.city})
                </p>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => {
                    addToCart(selectedProduct);
                    setSelectedProduct(null);
                    setShowCart(true);
                  }}
                  className="flex-1 rounded-xl bg-[#5B2146] px-4 py-2.5 text-xs font-bold text-white"
                >
                  Add to Cart
                </button>
                {selectedProduct.whatsappNumber && (
                  <a
                    href={`https://wa.me/${selectedProduct.whatsappNumber.replace(/\D/g, '')}`}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white"
                  >
                    WhatsApp Seller
                  </a>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Cart & Checkout Drawer */}
        {showCart && (
          <div
            className="fixed inset-0 z-50 flex justify-end bg-black/50"
            onClick={() => setShowCart(false)}
          >
            <div
              className="flex h-full w-full max-w-md flex-col bg-white p-5 shadow-xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between border-b border-[#EADFD7] pb-3">
                <h3 className="text-base font-extrabold text-[#2A1A24]">Your Cart</h3>
                <button type="button" onClick={() => setShowCart(false)}>
                  <X className="h-5 w-5 text-[#7D6673]" />
                </button>
              </div>

              <div className="flex-1 space-y-3 overflow-y-auto py-4">
                {cart.length === 0 ? (
                  <p className="text-xs text-[#7D6673]">Your cart is empty.</p>
                ) : (
                  cart.map((c) => (
                    <div
                      key={c.productId}
                      className="flex items-center justify-between rounded-xl border border-[#EADFD7] p-3 text-xs"
                    >
                      <div>
                        <p className="font-bold text-[#2A1A24]">{c.title}</p>
                        <p className="text-[#7D6673]">
                          ₹{c.price} / {c.unit}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => updateCartQty(c.productId, c.quantity - 1)}
                          className="rounded-lg bg-[#FAF7F2] p-1"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="font-bold">{c.quantity}</span>
                        <button
                          type="button"
                          onClick={() => updateCartQty(c.productId, c.quantity + 1)}
                          className="rounded-lg bg-[#FAF7F2] p-1"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {cart.length > 0 && (
                <form onSubmit={handleCheckout} className="space-y-3 border-t border-[#EADFD7] pt-4">
                  <p className="text-sm font-extrabold text-[#5B2146]">
                    Total: ₹{cartTotal.toLocaleString('en-IN')}
                  </p>
                  <input
                    type="text"
                    required
                    value={buyerName}
                    onChange={(e) => setBuyerName(e.target.value)}
                    placeholder="Your Name *"
                    className="w-full rounded-xl border border-[#EADFD7] px-3 py-2 text-xs"
                  />
                  <input
                    type="text"
                    required
                    value={buyerPhone}
                    onChange={(e) => setBuyerPhone(e.target.value)}
                    placeholder="Phone / WhatsApp Number *"
                    className="w-full rounded-xl border border-[#EADFD7] px-3 py-2 text-xs"
                  />
                  <input
                    type="text"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Delivery address or notes"
                    className="w-full rounded-xl border border-[#EADFD7] px-3 py-2 text-xs"
                  />
                  <button
                    type="submit"
                    className="w-full rounded-xl bg-[#5B2146] py-2.5 text-xs font-extrabold text-white hover:bg-[#431633]"
                  >
                    Place Order
                  </button>
                </form>
              )}
            </div>
          </div>
        )}
      </div>
    </StudioShell>
  );
}
