'use client';

import { useState } from 'react';
import {
  Tag,
  Plus,
  Sparkles,
  Copy,
  Trash2,
  Edit3,
  Eye,
  EyeOff,
  Package,
  ClipboardList,
  ImagePlus,
  CheckCircle2,
} from 'lucide-react';
import StudioShell from '@/components/StudioShell';
import { useStudio } from '@/context/StudioContext';
import { CATEGORY_LABELS } from '@/lib/translations';
import { OrderRecord, ProductCategory, ProductListing } from '@/lib/types';

const CATEGORIES: ProductCategory[] = [
  'masala',
  'diwali_faral',
  'pickles_snacks',
  'tailoring',
  'handicrafts',
  'beauty_services',
  'tutoring_freelance',
  'other',
];

export default function SellPage() {
  const {
    language,
    business,
    myListings,
    addListing,
    updateListing,
    deleteListing,
    orders,
    updateOrderStatus,
    incrementAiUsage,
  } = useStudio();

  const catLabels = CATEGORY_LABELS[language];
  const [activeSection, setActiveSection] = useState<'listings' | 'orders'>('listings');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [aiBusy, setAiBusy] = useState(false);
  const [savedMsg, setSavedMsg] = useState('');

  // Form state
  const [itemKind, setItemKind] = useState<'product' | 'service'>('product');
  const [category, setCategory] = useState<ProductCategory>('masala');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('200');
  const [unit, setUnit] = useState('500g');
  const [stock, setStock] = useState('20');
  const [variants, setVariants] = useState('');
  const [deliveryOptions, setDeliveryOptions] = useState('');
  const [ingredients, setIngredients] = useState('');
  const [allergens, setAllergens] = useState('');
  const [shelfLife, setShelfLife] = useState('');
  const [storageInfo, setStorageInfo] = useState('');
  const [serviceArea, setServiceArea] = useState('');
  const [duration, setDuration] = useState('');
  const [bookingRequirements, setBookingRequirements] = useState('');
  const [images, setImages] = useState<string[]>([]);
  const [status, setStatus] = useState<'draft' | 'published'>('published');

  const resetForm = () => {
    setEditingId(null);
    setItemKind('product');
    setCategory('masala');
    setTitle('');
    setDescription('');
    setPrice('200');
    setUnit('500g');
    setStock('20');
    setVariants('');
    setDeliveryOptions('');
    setIngredients('');
    setAllergens('');
    setShelfLife('');
    setStorageInfo('');
    setServiceArea('');
    setDuration('');
    setBookingRequirements('');
    setImages([]);
    setStatus('published');
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []).slice(0, 4);
    files.forEach((file) => {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          setImages((prev) => [...prev, reader.result as string].slice(0, 4));
        }
      };
      reader.readAsDataURL(file);
    });
  };

  const handleAiImproveDescription = async () => {
    if (!title.trim()) return;
    setAiBusy(true);
    try {
      const res = await fetch('/api/ai-copilot', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mode: 'listing_helper',
          language,
          prompt: `Write a clear, honest product/service description using ONLY these facts (do not invent any claims): Title: ${title}, Category: ${category}, Price: ₹${price}/${unit}, Ingredients/Specs: ${ingredients || 'not specified'}, Delivery/Area: ${deliveryOptions || serviceArea || 'local'}.`,
        }),
      });
      const json = await res.json();
      if (json.text) setDescription(json.text);
      incrementAiUsage();
    } finally {
      setAiBusy(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const payload = {
      itemKind,
      listingType: 'sell' as const,
      category,
      title: title.trim(),
      description: description.trim(),
      price: Number(price) || 0,
      unit: unit.trim() || 'piece',
      stock: Number(stock) || 0,
      variants: variants.trim(),
      deliveryOrServiceOptions: deliveryOptions.trim(),
      ingredients: ingredients.trim(),
      allergens: allergens.trim(),
      shelfLife: shelfLife.trim(),
      storageInfo: storageInfo.trim(),
      serviceArea: serviceArea.trim(),
      duration: duration.trim(),
      bookingRequirements: bookingRequirements.trim(),
      images,
      status,
      sellerName: business.businessName || business.ownerName || 'My AIHer Business',
      city: business.city || 'Pune / PCMC',
      whatsappNumber: business.whatsappNumber,
      instagramUrl: business.instagramUrl,
    };

    if (editingId) {
      updateListing(editingId, payload);
      setSavedMsg('Listing updated!');
    } else {
      addListing(payload);
      setSavedMsg(status === 'draft' ? 'Saved as draft!' : 'Published to Marketplace!');
    }
    setTimeout(() => setSavedMsg(''), 3000);
    resetForm();
  };

  const loadForEdit = (item: ProductListing) => {
    setEditingId(item.id);
    setItemKind(item.itemKind);
    setCategory(item.category);
    setTitle(item.title);
    setDescription(item.description);
    setPrice(String(item.price));
    setUnit(item.unit);
    setStock(String(item.stock));
    setVariants(item.variants || '');
    setDeliveryOptions(item.deliveryOrServiceOptions || '');
    setIngredients(item.ingredients || '');
    setAllergens(item.allergens || '');
    setShelfLife(item.shelfLife || '');
    setStorageInfo(item.storageInfo || '');
    setServiceArea(item.serviceArea || '');
    setDuration(item.duration || '');
    setBookingRequirements(item.bookingRequirements || '');
    setImages(item.images || []);
    setStatus(item.status === 'draft' ? 'draft' : 'published');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const duplicateItem = (item: ProductListing) => {
    addListing({
      ...item,
      title: `${item.title} (Copy)`,
      status: 'draft',
    });
  };

  const isFoodCategory =
    category === 'masala' || category === 'diwali_faral' || category === 'pickles_snacks';

  return (
    <StudioShell>
      <div className="space-y-6">
        {/* Top Mode Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setActiveSection('listings')}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold ${
                activeSection === 'listings'
                  ? 'bg-[#5B2146] text-white'
                  : 'border border-[#EADFD7] bg-white text-[#4A3542]'
              }`}
            >
              <Package className="h-4 w-4" />
              Products & Services ({myListings.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveSection('orders')}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold ${
                activeSection === 'orders'
                  ? 'bg-[#5B2146] text-white'
                  : 'border border-[#EADFD7] bg-white text-[#4A3542]'
              }`}
            >
              <ClipboardList className="h-4 w-4" />
              Incoming Orders ({orders.length})
            </button>
          </div>
          {savedMsg && (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-[#4F7762]">
              <CheckCircle2 className="h-4 w-4" />
              {savedMsg}
            </span>
          )}
        </div>

        {activeSection === 'listings' ? (
          <div className="grid gap-6 lg:grid-cols-5">
            {/* Add / Edit Product Information Form */}
            <form
              onSubmit={handleSubmit}
              className="space-y-4 rounded-2xl border border-[#EADFD7] bg-white p-5 shadow-xs lg:col-span-3"
            >
              <div className="flex items-center justify-between border-b border-[#EADFD7] pb-2.5">
                <h2 className="flex items-center gap-2 text-base font-extrabold text-[#2A1A24]">
                  <Tag className="h-4 w-4 text-[#5B2146]" />
                  {editingId ? 'Edit Product / Service' : 'Add Product / Service (Product Info)'}
                </h2>
                {editingId && (
                  <button
                    type="button"
                    onClick={resetForm}
                    className="text-xs font-bold text-[#D96B43] hover:underline"
                  >
                    Cancel Edit
                  </button>
                )}
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-bold text-[#4A3542]">Type</label>
                  <select
                    value={itemKind}
                    onChange={(e) => setItemKind(e.target.value as 'product' | 'service')}
                    className="w-full rounded-xl border border-[#EADFD7] px-3 py-2 text-sm"
                  >
                    <option value="product">Physical Product (Masala, Faral, Craft...)</option>
                    <option value="service">Service (Tailoring, Beauty, Tutoring...)</option>
                  </select>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-bold text-[#4A3542]">Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as ProductCategory)}
                    className="w-full rounded-xl border border-[#EADFD7] px-3 py-2 text-sm"
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {catLabels[c]}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label className="mb-1 block text-xs font-bold text-[#4A3542]">Title *</label>
                  <input
                    type="text"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g. Homemade Kala Masala / Authentic Diwali Faral Box"
                    className="w-full rounded-xl border border-[#EADFD7] px-3 py-2 text-sm"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-bold text-[#4A3542]">Price (₹)</label>
                  <input
                    type="number"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    className="w-full rounded-xl border border-[#EADFD7] px-3 py-2 text-sm"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-bold text-[#4A3542]">
                    Unit / Pack Size
                  </label>
                  <input
                    type="text"
                    value={unit}
                    onChange={(e) => setUnit(e.target.value)}
                    placeholder="500g / 1kg / hour / piece"
                    className="w-full rounded-xl border border-[#EADFD7] px-3 py-2 text-sm"
                  />
                </div>

                {itemKind === 'product' && (
                  <>
                    <div>
                      <label className="mb-1 block text-xs font-bold text-[#4A3542]">
                        Available Stock
                      </label>
                      <input
                        type="number"
                        value={stock}
                        onChange={(e) => setStock(e.target.value)}
                        className="w-full rounded-xl border border-[#EADFD7] px-3 py-2 text-sm"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-bold text-[#4A3542]">
                        Variants (Optional)
                      </label>
                      <input
                        type="text"
                        value={variants}
                        onChange={(e) => setVariants(e.target.value)}
                        placeholder="250g, 500g, 1kg"
                        className="w-full rounded-xl border border-[#EADFD7] px-3 py-2 text-sm"
                      />
                    </div>
                  </>
                )}

                {/* Contextual Food Fields */}
                {itemKind === 'product' && isFoodCategory && (
                  <>
                    <div>
                      <label className="mb-1 block text-xs font-bold text-[#4A3542]">
                        Ingredients
                      </label>
                      <input
                        type="text"
                        value={ingredients}
                        onChange={(e) => setIngredients(e.target.value)}
                        placeholder="Pure ghee, spices, zero preservatives"
                        className="w-full rounded-xl border border-[#EADFD7] px-3 py-2 text-sm"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-bold text-[#4A3542]">
                        Allergens (Optional)
                      </label>
                      <input
                        type="text"
                        value={allergens}
                        onChange={(e) => setAllergens(e.target.value)}
                        placeholder="e.g. Nuts, Dairy, None"
                        className="w-full rounded-xl border border-[#EADFD7] px-3 py-2 text-sm"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-bold text-[#4A3542]">
                        Shelf Life
                      </label>
                      <input
                        type="text"
                        value={shelfLife}
                        onChange={(e) => setShelfLife(e.target.value)}
                        placeholder="e.g. 45 days"
                        className="w-full rounded-xl border border-[#EADFD7] px-3 py-2 text-sm"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-bold text-[#4A3542]">
                        Storage Info
                      </label>
                      <input
                        type="text"
                        value={storageInfo}
                        onChange={(e) => setStorageInfo(e.target.value)}
                        placeholder="Airtight jar, cool dry place"
                        className="w-full rounded-xl border border-[#EADFD7] px-3 py-2 text-sm"
                      />
                    </div>
                  </>
                )}

                {/* Contextual Service Fields */}
                {itemKind === 'service' && (
                  <>
                    <div>
                      <label className="mb-1 block text-xs font-bold text-[#4A3542]">
                        Service Area
                      </label>
                      <input
                        type="text"
                        value={serviceArea}
                        onChange={(e) => setServiceArea(e.target.value)}
                        placeholder="Akurdi, Nigdi, Pimpri / Online"
                        className="w-full rounded-xl border border-[#EADFD7] px-3 py-2 text-sm"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-bold text-[#4A3542]">
                        Duration / Turnaround
                      </label>
                      <input
                        type="text"
                        value={duration}
                        onChange={(e) => setDuration(e.target.value)}
                        placeholder="e.g. 48 hours / 1 hour session"
                        className="w-full rounded-xl border border-[#EADFD7] px-3 py-2 text-sm"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="mb-1 block text-xs font-bold text-[#4A3542]">
                        Booking Requirements
                      </label>
                      <input
                        type="text"
                        value={bookingRequirements}
                        onChange={(e) => setBookingRequirements(e.target.value)}
                        placeholder="e.g. 1 day advance WhatsApp booking"
                        className="w-full rounded-xl border border-[#EADFD7] px-3 py-2 text-sm"
                      />
                    </div>
                  </>
                )}

                <div className="sm:col-span-2">
                  <div className="mb-1 flex items-center justify-between">
                    <label className="text-xs font-bold text-[#4A3542]">Description</label>
                    <button
                      type="button"
                      disabled={aiBusy || !title.trim()}
                      onClick={handleAiImproveDescription}
                      className="inline-flex items-center gap-1 rounded-lg bg-[#FAF7F2] px-2.5 py-1 text-[11px] font-bold text-[#5B2146] hover:bg-[#F3ECE4] disabled:opacity-50"
                    >
                      <Sparkles className="h-3 w-3 text-[#D96B43]" />
                      {aiBusy ? 'Polishing...' : 'AI Listing Helper'}
                    </button>
                  </div>
                  <textarea
                    rows={3}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Describe your product or service clearly..."
                    className="w-full rounded-xl border border-[#EADFD7] px-3 py-2 text-sm"
                  />
                </div>

                {/* Image Upload */}
                <div className="sm:col-span-2">
                  <label className="mb-1 block text-xs font-bold text-[#4A3542]">
                    Product Photos (up to 4)
                  </label>
                  <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-dashed border-[#5B2146]/40 bg-[#FAF7F2] px-4 py-2 text-xs font-bold text-[#5B2146]">
                    <ImagePlus className="h-4 w-4" />
                    Upload Photos
                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      onChange={handleImageUpload}
                      className="hidden"
                    />
                  </label>
                  {images.length > 0 && (
                    <div className="mt-2 flex gap-2">
                      {images.map((src, i) => (
                        <img
                          key={i}
                          src={src}
                          alt="Product preview"
                          className="h-14 w-14 rounded-lg border border-[#EADFD7] object-cover"
                        />
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value as 'draft' | 'published')}
                  className="rounded-xl border border-[#EADFD7] px-3 py-2 text-xs font-bold"
                >
                  <option value="published">Publish Now</option>
                  <option value="draft">Save as Draft</option>
                </select>
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#5B2146] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#431633]"
                >
                  <Plus className="h-4 w-4" />
                  {editingId ? 'Save Changes' : 'Save Listing'}
                </button>
              </div>
            </form>

            {/* Seller's Listings List */}
            <div className="space-y-3 lg:col-span-2">
              <h3 className="text-sm font-extrabold uppercase tracking-wide text-[#5B2146]">
                Your Listings ({myListings.length})
              </h3>
              {myListings.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-[#EADFD7] bg-white p-6 text-center text-xs text-[#7D6673]">
                  No listings yet. Add your first homemade masala, Diwali faral, or service on the left!
                </div>
              ) : (
                myListings.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-2xl border border-[#EADFD7] bg-white p-4 shadow-xs"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span
                          className={`inline-block rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${
                            item.status === 'published'
                              ? 'bg-emerald-100 text-emerald-800'
                              : 'bg-amber-100 text-amber-900'
                          }`}
                        >
                          {item.status}
                        </span>
                        <h4 className="mt-1 text-sm font-extrabold text-[#2A1A24]">{item.title}</h4>
                        <p className="text-xs font-bold text-[#D96B43]">
                          ₹{item.price} / {item.unit} • Stock: {item.stock}
                        </p>
                      </div>
                    </div>

                    <div className="mt-3 flex flex-wrap gap-1.5">
                      <button
                        type="button"
                        onClick={() => loadForEdit(item)}
                        className="inline-flex items-center gap-1 rounded-lg bg-[#FAF7F2] px-2.5 py-1 text-xs font-semibold text-[#5B2146]"
                      >
                        <Edit3 className="h-3 w-3" /> Edit
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          updateListing(item.id, {
                            status: item.status === 'published' ? 'unpublished' : 'published',
                          })
                        }
                        className="inline-flex items-center gap-1 rounded-lg bg-[#FAF7F2] px-2.5 py-1 text-xs font-semibold text-[#4A3542]"
                      >
                        {item.status === 'published' ? (
                          <>
                            <EyeOff className="h-3 w-3" /> Unpublish
                          </>
                        ) : (
                          <>
                            <Eye className="h-3 w-3" /> Publish
                          </>
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() => duplicateItem(item)}
                        className="inline-flex items-center gap-1 rounded-lg bg-[#FAF7F2] px-2.5 py-1 text-xs font-semibold text-[#4A3542]"
                      >
                        <Copy className="h-3 w-3" /> Duplicate
                      </button>
                      {confirmDeleteId === item.id ? (
                        <button
                          type="button"
                          onClick={() => {
                            deleteListing(item.id);
                            setConfirmDeleteId(null);
                          }}
                          className="rounded-lg bg-rose-600 px-2.5 py-1 text-xs font-bold text-white"
                        >
                          Confirm Delete
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(item.id)}
                          className="inline-flex items-center gap-1 rounded-lg bg-rose-50 px-2.5 py-1 text-xs font-semibold text-rose-700"
                        >
                          <Trash2 className="h-3 w-3" /> Delete
                        </button>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        ) : (
          /* Incoming Orders */
          <section className="space-y-3 rounded-2xl border border-[#EADFD7] bg-white p-5 shadow-xs">
            <h2 className="text-base font-extrabold text-[#2A1A24]">Incoming Orders</h2>
            {orders.length === 0 ? (
              <p className="text-xs text-[#7D6673]">
                No orders yet. Orders placed via the Buy Marketplace appear here.
              </p>
            ) : (
              orders.map((ord) => (
                <div
                  key={ord.id}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#EADFD7] bg-[#FAF7F2]/60 p-4"
                >
                  <div>
                    <p className="text-sm font-extrabold text-[#2A1A24]">
                      {ord.orderNumber} — {ord.buyerName} ({ord.buyerPhone})
                    </p>
                    <p className="text-xs text-[#7D6673]">
                      {ord.items.map((i) => `${i.title} × ${i.quantity}`).join(', ')} •{' '}
                      <strong className="text-[#5B2146]">₹{ord.totalAmount}</strong>
                    </p>
                  </div>
                  <select
                    value={ord.status}
                    onChange={(e) =>
                      updateOrderStatus(ord.id, e.target.value as OrderRecord['status'])
                    }
                    className="rounded-xl border border-[#EADFD7] bg-white px-3 py-1.5 text-xs font-bold text-[#5B2146]"
                  >
                    <option value="pending">Pending</option>
                    <option value="confirmed">Confirmed</option>
                    <option value="shipped">Shipped</option>
                    <option value="completed">Completed</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                </div>
              ))
            )}
          </section>
        )}
      </div>
    </StudioShell>
  );
}
