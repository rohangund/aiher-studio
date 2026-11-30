'use client';

import { useState } from 'react';
import {
  Megaphone,
  Sparkles,
  Save,
  Copy,
  Check,
  MessageCircle,
  ShieldAlert,
} from 'lucide-react';
import StudioShell from '@/components/StudioShell';
import { useStudio } from '@/context/StudioContext';
import { Language } from '@/lib/types';

const GOALS = [
  'Sell more products',
  'Get more WhatsApp inquiries',
  'Promote Diwali / Festival collection',
  'Announce a discount offer',
  'Promote a new business',
  'Find local customers',
];

export default function AdvertisePage() {
  const { language, business, myListings, campaigns, saveCampaign, incrementAiUsage } = useStudio();

  const [goal, setGoal] = useState(GOALS[0]);
  const [productOrOffer, setProductOrOffer] = useState(
    myListings[0]?.title || 'Homemade Kala Masala & Diwali Faral'
  );
  const [audience, setAudience] = useState('Local families, working women & festival shoppers');
  const [campaignLang, setCampaignLang] = useState<Language>(language);
  const [headline, setHeadline] = useState('');
  const [description, setDescription] = useState('');
  const [cta, setCta] = useState('Message us on WhatsApp to order today!');
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const generateCampaign = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/ai-copilot', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mode: 'campaign',
          language: campaignLang,
          prompt: `Create an organic promotional campaign for "${business.businessName || 'Women-led Business'}" (${business.city}). Goal: ${goal}. Product/Offer: ${productOrOffer}. Target Audience: ${audience}. Include a catchy headline, 2-sentence description, and WhatsApp CTA.`,
        }),
      });
      const json = await res.json();
      const text: string = json.text || '';
      const lines = text.split('\n').filter((l) => l.trim());
      setHeadline(lines[0]?.replace(/[*#]/g, '').trim() || `✨ ${productOrOffer}`);
      setDescription(lines.slice(1).join(' ').trim() || text);
      incrementAiUsage();
    } finally {
      setLoading(false);
    }
  };

  const fullPreview = `${headline || productOrOffer}\n\n${description}\n\n👉 ${cta}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(fullPreview);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <StudioShell>
      <div className="space-y-6">
        {/* Free Organic vs Paid Notice */}
        <div className="flex items-start gap-3 rounded-2xl border border-[#EADFD7] bg-white p-4 text-xs text-[#4A3542] shadow-xs">
          <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#4F7762]" />
          <div>
            <strong className="text-[#5B2146]">₹0 Organic Promotion First:</strong> All campaign
            generators, WhatsApp broadcasts, and Instagram previews here are 100% free. AIHer Studio
            never launches paid ads or spends money without your explicit external ad-account setup.
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Campaign Builder */}
          <section className="space-y-4 rounded-2xl border border-[#EADFD7] bg-white p-5 shadow-xs">
            <h2 className="flex items-center gap-2 text-base font-extrabold text-[#2A1A24]">
              <Megaphone className="h-5 w-5 text-[#D96B43]" />
              Guided Campaign Builder
            </h2>

            <div className="space-y-3">
              <div>
                <label className="mb-1 block text-xs font-bold text-[#4A3542]">Campaign Goal</label>
                <select
                  value={goal}
                  onChange={(e) => setGoal(e.target.value)}
                  className="w-full rounded-xl border border-[#EADFD7] px-3 py-2 text-sm"
                >
                  {GOALS.map((g) => (
                    <option key={g} value={g}>
                      {g}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold text-[#4A3542]">
                  Product, Service, or Offer
                </label>
                <input
                  type="text"
                  value={productOrOffer}
                  onChange={(e) => setProductOrOffer(e.target.value)}
                  className="w-full rounded-xl border border-[#EADFD7] px-3 py-2 text-sm"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold text-[#4A3542]">
                  Target Audience
                </label>
                <input
                  type="text"
                  value={audience}
                  onChange={(e) => setAudience(e.target.value)}
                  className="w-full rounded-xl border border-[#EADFD7] px-3 py-2 text-sm"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold text-[#4A3542]">
                  Campaign Language
                </label>
                <select
                  value={campaignLang}
                  onChange={(e) => setCampaignLang(e.target.value as Language)}
                  className="w-full rounded-xl border border-[#EADFD7] px-3 py-2 text-sm"
                >
                  <option value="mr">मराठी (Marathi)</option>
                  <option value="hi">हिंदी (Hindi)</option>
                  <option value="en">English</option>
                </select>
              </div>

              <button
                type="button"
                disabled={loading}
                onClick={generateCampaign}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#5B2146] to-[#D96B43] px-4 py-2.5 text-sm font-bold text-white"
              >
                <Sparkles className="h-4 w-4" />
                {loading ? 'Generating Campaign...' : 'Generate Campaign Copy'}
              </button>
            </div>
          </section>

          {/* Preview & Share */}
          <section className="space-y-4 rounded-2xl border border-[#EADFD7] bg-white p-5 shadow-xs">
            <h3 className="text-base font-extrabold text-[#2A1A24]">Campaign Preview & Actions</h3>

            <input
              type="text"
              value={headline}
              onChange={(e) => setHeadline(e.target.value)}
              placeholder="Headline..."
              className="w-full rounded-xl border border-[#EADFD7] px-3 py-2 text-sm font-bold"
            />
            <textarea
              rows={4}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Promotional description..."
              className="w-full rounded-xl border border-[#EADFD7] px-3 py-2 text-sm"
            />
            <input
              type="text"
              value={cta}
              onChange={(e) => setCta(e.target.value)}
              placeholder="Call to action..."
              className="w-full rounded-xl border border-[#EADFD7] px-3 py-2 text-xs font-semibold"
            />

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#EADFD7] bg-[#FAF7F2] px-3.5 py-2 text-xs font-bold text-[#5B2146]"
              >
                {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                {copied ? 'Copied!' : 'Copy Copy'}
              </button>

              <button
                type="button"
                onClick={() =>
                  saveCampaign({
                    title: productOrOffer,
                    goal,
                    productOrOffer,
                    targetAudience: audience,
                    language: campaignLang,
                    headline: headline || productOrOffer,
                    description,
                    cta,
                    channel: 'organic_whatsapp',
                  })
                }
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#5B2146] px-3.5 py-2 text-xs font-bold text-white"
              >
                <Save className="h-3.5 w-3.5" />
                Save Draft
              </button>

              <a
                href={`https://wa.me/?text=${encodeURIComponent(fullPreview)}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-bold text-white"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                Share on WhatsApp
              </a>
            </div>
          </section>
        </div>

        {/* Saved Campaign Drafts */}
        {campaigns.length > 0 && (
          <section className="rounded-2xl border border-[#EADFD7] bg-white p-5 shadow-xs">
            <h3 className="text-sm font-extrabold text-[#5B2146]">
              Saved Campaign Drafts ({campaigns.length})
            </h3>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {campaigns.map((c) => (
                <div key={c.id} className="rounded-xl border border-[#EADFD7] bg-[#FAF7F2] p-3 text-xs">
                  <p className="font-extrabold text-[#2A1A24]">{c.headline}</p>
                  <p className="mt-1 text-[#4A3542]">{c.description}</p>
                  <p className="mt-1 text-[11px] font-semibold text-[#D96B43]">Goal: {c.goal}</p>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </StudioShell>
  );
}
