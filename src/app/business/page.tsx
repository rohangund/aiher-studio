'use client';

import { useState, useEffect } from 'react';
import {
  Store,
  Save,
  CheckCircle2,
  Camera,
  MessageCircle,
  Globe,
  Copy,
  Check,
  Eye,
  ShieldCheck,
} from 'lucide-react';
import StudioShell from '@/components/StudioShell';
import { useStudio } from '@/context/StudioContext';
import { BusinessProfile, BusinessType } from '@/lib/types';
import { UI_TEXT } from '@/lib/translations';

const BUSINESS_TYPES: Array<{ value: BusinessType; label: string }> = [
  { value: 'food_business', label: 'Food Business (Masala, Faral, Pickles, Tiffin)' },
  { value: 'product_selling', label: 'Product Selling (Retail / Home Products)' },
  { value: 'handmade_artisan', label: 'Handmade & Artisan Products' },
  { value: 'services', label: 'Services (Tailoring, Beauty, Repairs)' },
  { value: 'freelancing', label: 'Freelancing / Tutoring / Consulting' },
  { value: 'retail', label: 'Shop / Small & Large Scale Retail' },
  { value: 'other', label: 'Other Business' },
];

const PAYMENT_OPTIONS = ['UPI / GPay / PhonePe', 'Cash on Delivery', 'Bank Transfer', 'Card / POS'];
const DELIVERY_OPTIONS = ['Local Pickup', 'Home Delivery', 'Courier / Pan-India', 'Online / Remote Service'];

export default function MyBusinessPage() {
  const { language, business, saveBusiness, profileCompletion } = useStudio();
  const [form, setForm] = useState<BusinessProfile>(business);
  const [saved, setSaved] = useState(false);
  const [copiedUrl, setCopiedUrl] = useState(false);
  const [showPublicPreview, setShowPublicPreview] = useState(false);
  const t = UI_TEXT[language];

  useEffect(() => {
    setForm(business);
  }, [business]);

  const toggleArrayItem = (arr: string[], item: string) =>
    arr.includes(item) ? arr.filter((x) => x !== item) : [...arr, item];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    saveBusiness(form);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const publicUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/buy?seller=${encodeURIComponent(form.slug || 'my-business')}`
      : `/buy?seller=${form.slug || 'my-business'}`;

  const copyShareUrl = () => {
    navigator.clipboard.writeText(publicUrl);
    setCopiedUrl(true);
    setTimeout(() => setCopiedUrl(false), 2000);
  };

  return (
    <StudioShell>
      <div className="grid gap-6 lg:grid-cols-3">
        <form
          onSubmit={handleSubmit}
          className="space-y-5 rounded-2xl border border-[#EADFD7] bg-white p-6 shadow-xs lg:col-span-2"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EADFD7] pb-3">
            <div className="flex items-center gap-2">
              <Store className="h-5 w-5 text-[#5B2146]" />
              <h2 className="text-base font-extrabold text-[#2A1A24]">{t.nav.business}</h2>
            </div>
            <div className="flex items-center gap-2">
              <span className="rounded-full bg-[#FAF7F2] px-3 py-1 text-xs font-bold text-[#5B2146]">
                {profileCompletion}% Complete
              </span>
              <select
                value={form.status}
                onChange={(e) =>
                  setForm({ ...form, status: e.target.value as BusinessProfile['status'] })
                }
                className="rounded-xl border border-[#EADFD7] bg-[#FAF7F2] px-2.5 py-1 text-xs font-bold text-[#5B2146]"
              >
                <option value="draft">Draft</option>
                <option value="published">Published</option>
                <option value="disabled">Temporarily Disabled</option>
              </select>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-bold text-[#4A3542]">
                Business / SHG / Venture Name *
              </label>
              <input
                type="text"
                required
                value={form.businessName}
                onChange={(e) => setForm({ ...form, businessName: e.target.value })}
                placeholder="e.g. Adishakti Mahila Bachat Gat"
                className="w-full rounded-xl border border-[#EADFD7] px-3 py-2 text-sm focus:border-[#5B2146] focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold text-[#4A3542]">
                Owner / Public Display Name
              </label>
              <input
                type="text"
                value={form.ownerName}
                onChange={(e) => setForm({ ...form, ownerName: e.target.value })}
                placeholder="e.g. Sunita Patil"
                className="w-full rounded-xl border border-[#EADFD7] px-3 py-2 text-sm focus:border-[#5B2146] focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold text-[#4A3542]">Business Type</label>
              <select
                value={form.businessType}
                onChange={(e) =>
                  setForm({ ...form, businessType: e.target.value as BusinessType })
                }
                className="w-full rounded-xl border border-[#EADFD7] px-3 py-2 text-sm focus:border-[#5B2146] focus:outline-none"
              >
                {BUSINESS_TYPES.map((bt) => (
                  <option key={bt.value} value={bt.value}>
                    {bt.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold text-[#4A3542]">Category</label>
              <input
                type="text"
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                placeholder="Homemade Masala, Diwali Faral, Tailoring..."
                className="w-full rounded-xl border border-[#EADFD7] px-3 py-2 text-sm focus:border-[#5B2146] focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold text-[#4A3542]">City & Service Area</label>
              <input
                type="text"
                value={form.city}
                onChange={(e) => setForm({ ...form, city: e.target.value })}
                placeholder="Pune / Pimpri-Chinchwad"
                className="w-full rounded-xl border border-[#EADFD7] px-3 py-2 text-sm focus:border-[#5B2146] focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold text-[#4A3542]">Business Hours</label>
              <input
                type="text"
                value={form.businessHours}
                onChange={(e) => setForm({ ...form, businessHours: e.target.value })}
                placeholder="9:00 AM – 8:00 PM"
                className="w-full rounded-xl border border-[#EADFD7] px-3 py-2 text-sm focus:border-[#5B2146] focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold text-[#4A3542]">
                WhatsApp Number (with country code, e.g. 91...)
              </label>
              <input
                type="text"
                value={form.whatsappNumber}
                onChange={(e) => setForm({ ...form, whatsappNumber: e.target.value })}
                placeholder="9198XXXXXXXX"
                className="w-full rounded-xl border border-[#EADFD7] px-3 py-2 text-sm focus:border-[#5B2146] focus:outline-none"
              />
              <label className="mt-1.5 flex items-center gap-2 text-xs text-[#7D6673]">
                <input
                  type="checkbox"
                  checked={form.showWhatsAppPublicly}
                  onChange={(e) => setForm({ ...form, showWhatsAppPublicly: e.target.checked })}
                />
                Show WhatsApp contact publicly on listings
              </label>
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold text-[#4A3542]">
                Instagram Profile URL
              </label>
              <input
                type="url"
                value={form.instagramUrl}
                onChange={(e) => setForm({ ...form, instagramUrl: e.target.value })}
                placeholder="https://instagram.com/yourpage"
                className="w-full rounded-xl border border-[#EADFD7] px-3 py-2 text-sm focus:border-[#5B2146] focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold text-[#4A3542]">Facebook Page URL</label>
              <input
                type="url"
                value={form.facebookUrl}
                onChange={(e) => setForm({ ...form, facebookUrl: e.target.value })}
                placeholder="https://facebook.com/yourpage"
                className="w-full rounded-xl border border-[#EADFD7] px-3 py-2 text-sm focus:border-[#5B2146] focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold text-[#4A3542]">YouTube Channel URL</label>
              <input
                type="url"
                value={form.youtubeUrl}
                onChange={(e) => setForm({ ...form, youtubeUrl: e.target.value })}
                placeholder="https://youtube.com/@yourchannel"
                className="w-full rounded-xl border border-[#EADFD7] px-3 py-2 text-sm focus:border-[#5B2146] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold text-[#4A3542]">
              About Your Business (Marathi / Hindi / English)
            </label>
            <textarea
              rows={3}
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              placeholder="Describe what you make, sell, or offer..."
              className="w-full rounded-xl border border-[#EADFD7] px-3 py-2 text-sm focus:border-[#5B2146] focus:outline-none"
            />
          </div>

          {/* Payment & Delivery Checkboxes */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <p className="mb-1.5 text-xs font-bold text-[#4A3542]">Payment Methods Accepted</p>
              <div className="flex flex-wrap gap-2">
                {PAYMENT_OPTIONS.map((opt) => {
                  const active = form.paymentMethods.includes(opt);
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() =>
                        setForm({ ...form, paymentMethods: toggleArrayItem(form.paymentMethods, opt) })
                      }
                      className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
                        active ? 'bg-[#5B2146] text-white' : 'bg-[#FAF7F2] text-[#4A3542]'
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <p className="mb-1.5 text-xs font-bold text-[#4A3542]">Delivery & Service Options</p>
              <div className="flex flex-wrap gap-2">
                {DELIVERY_OPTIONS.map((opt) => {
                  const active = form.deliveryOptions.includes(opt);
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() =>
                        setForm({
                          ...form,
                          deliveryOptions: toggleArrayItem(form.deliveryOptions, opt),
                        })
                      }
                      className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
                        active ? 'bg-[#4F7762] text-white' : 'bg-[#FAF7F2] text-[#4A3542]'
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Policies & Optional Compliance */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-bold text-[#4A3542]">
                Customer Policies (Orders / Returns)
              </label>
              <input
                type="text"
                value={form.customerPolicies}
                onChange={(e) => setForm({ ...form, customerPolicies: e.target.value })}
                className="w-full rounded-xl border border-[#EADFD7] px-3 py-2 text-sm focus:border-[#5B2146] focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold text-[#4A3542]">
                Optional Registration / FSSAI / Udyam No.
              </label>
              <input
                type="text"
                value={form.complianceInfo}
                onChange={(e) => setForm({ ...form, complianceInfo: e.target.value })}
                placeholder="Optional — add if applicable"
                className="w-full rounded-xl border border-[#EADFD7] px-3 py-2 text-sm focus:border-[#5B2146] focus:outline-none"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-xl bg-[#5B2146] px-5 py-2.5 text-sm font-bold text-white shadow-xs hover:bg-[#431633]"
            >
              <Save className="h-4 w-4" />
              Save Business Profile
            </button>

            <button
              type="button"
              onClick={() => setShowPublicPreview((v) => !v)}
              className="inline-flex items-center gap-2 rounded-xl border border-[#EADFD7] bg-[#FAF7F2] px-4 py-2.5 text-xs font-bold text-[#5B2146]"
            >
              <Eye className="h-4 w-4" />
              {showPublicPreview ? 'Hide Public Card' : 'Preview Public Profile'}
            </button>

            {saved && (
              <span className="inline-flex items-center gap-1 text-sm font-bold text-[#4F7762]">
                <CheckCircle2 className="h-4 w-4" />
                {t.saveSuccess}
              </span>
            )}
          </div>
        </form>

        {/* Shareable Digital Business Card */}
        <aside className="space-y-4">
          <div className="rounded-2xl border border-[#EADFD7] bg-white p-5 shadow-xs">
            <div className="flex items-center justify-between">
              <span className="rounded-full bg-[#5B2146] px-2.5 py-0.5 text-[11px] font-bold uppercase text-white">
                {form.status}
              </span>
              <ShieldCheck className="h-4 w-4 text-[#4F7762]" />
            </div>

            <h3 className="mt-3 text-lg font-extrabold text-[#2A1A24]">
              {form.businessName || 'Your Business Name'}
            </h3>
            {form.ownerName && (
              <p className="text-xs font-medium text-[#7D6673]">Owner: {form.ownerName}</p>
            )}
            <p className="mt-1 text-xs font-bold text-[#D96B43]">
              {form.category} • {form.city}
            </p>
            <p className="mt-3 text-sm text-[#4A3542]">
              {form.description || 'Your business story will appear here for customers.'}
            </p>

            <div className="mt-4 space-y-2">
              {form.whatsappNumber && form.showWhatsAppPublicly && (
                <a
                  href={`https://wa.me/${form.whatsappNumber.replace(/\D/g, '')}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-700"
                >
                  <MessageCircle className="h-4 w-4" />
                  Chat on WhatsApp
                </a>
              )}
              {form.instagramUrl && (
                <a
                  href={form.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-fuchsia-600 to-[#D96B43] px-4 py-2 text-xs font-bold text-white"
                >
                  <Camera className="h-4 w-4" />
                  Instagram Page
                </a>
              )}
            </div>

            {/* Shareable URL */}
            <div className="mt-4 rounded-xl bg-[#FAF7F2] p-3">
              <p className="flex items-center gap-1 text-[11px] font-bold text-[#5B2146]">
                <Globe className="h-3.5 w-3.5" />
                Shareable Store URL
              </p>
              <div className="mt-1.5 flex items-center gap-1.5">
                <input
                  type="text"
                  readOnly
                  value={publicUrl}
                  className="w-full rounded-lg border border-[#EADFD7] bg-white px-2 py-1 text-[11px] text-[#4A3542]"
                />
                <button
                  type="button"
                  onClick={copyShareUrl}
                  className="rounded-lg bg-[#5B2146] px-2.5 py-1 text-xs font-bold text-white"
                >
                  {copiedUrl ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                </button>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </StudioShell>
  );
}
