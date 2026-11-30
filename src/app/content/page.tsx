'use client';

import { useState } from 'react';
import { PenTool, Sparkles, Copy, Check, Save, RefreshCw, ExternalLink } from 'lucide-react';
import StudioShell from '@/components/StudioShell';
import { useStudio } from '@/context/StudioContext';
import { Language } from '@/lib/types';

const CONTENT_TYPES = [
  'Product Description',
  'Business Biography',
  'Instagram Caption',
  'Reels Script',
  'Story Idea',
  'WhatsApp Promotional Message',
  'Festival Greeting (Diwali / Sankranti / Gudhi Padwa)',
  'Offer & Discount Announcement',
  'Poster / Flyer Text',
  'Product Launch Announcement',
  'Business Introduction',
  'Customer Follow-up Message',
  'Email Template',
  'Weekly Content Calendar',
  'Customer FAQs',
  'Brand Tagline',
];

export default function CreateContentPage() {
  const { language, business, contentDrafts, saveContentDraft, incrementAiUsage } = useStudio();

  const [contentType, setContentType] = useState(CONTENT_TYPES[0]);
  const [subject, setSubject] = useState(
    business.category || 'Homemade Kala Masala & Authentic Diwali Faral'
  );
  const [audience, setAudience] = useState('Local families & festive shoppers');
  const [targetLang, setTargetLang] = useState<Language>(language);
  const [tone, setTone] = useState('Warm, trustworthy & festive');
  const [offerDetails, setOfferDetails] = useState('');
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const generate = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/ai-copilot', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mode: 'content',
          language: targetLang,
          prompt: `Generate "${contentType}" for business "${business.businessName || 'Women-led Studio'}". Subject/Product: ${subject}. Audience: ${audience}. Tone: ${tone}. Offer details: ${offerDetails || 'None'}.`,
        }),
      });
      const json = await res.json();
      setOutput(json.text || '');
      incrementAiUsage();
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <StudioShell>
      <div className="space-y-6">
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Content Form */}
          <section className="space-y-3 rounded-2xl border border-[#EADFD7] bg-white p-5 shadow-xs">
            <h2 className="flex items-center gap-2 text-base font-extrabold text-[#2A1A24]">
              <PenTool className="h-5 w-5 text-[#5B2146]" />
              AI Content Creation Studio
            </h2>

            <div>
              <label className="mb-1 block text-xs font-bold text-[#4A3542]">Content Type</label>
              <select
                value={contentType}
                onChange={(e) => setContentType(e.target.value)}
                className="w-full rounded-xl border border-[#EADFD7] px-3 py-2 text-sm"
              >
                {CONTENT_TYPES.map((ct) => (
                  <option key={ct} value={ct}>
                    {ct}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold text-[#4A3542]">
                Business or Product
              </label>
              <input
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full rounded-xl border border-[#EADFD7] px-3 py-2 text-sm"
              />
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-bold text-[#4A3542]">Language</label>
                <select
                  value={targetLang}
                  onChange={(e) => setTargetLang(e.target.value as Language)}
                  className="w-full rounded-xl border border-[#EADFD7] px-3 py-2 text-sm"
                >
                  <option value="mr">मराठी</option>
                  <option value="hi">हिंदी</option>
                  <option value="en">English</option>
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold text-[#4A3542]">Tone</label>
                <input
                  type="text"
                  value={tone}
                  onChange={(e) => setTone(e.target.value)}
                  className="w-full rounded-xl border border-[#EADFD7] px-3 py-2 text-sm"
                />
              </div>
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
                Optional Offer / Price Details
              </label>
              <input
                type="text"
                value={offerDetails}
                onChange={(e) => setOfferDetails(e.target.value)}
                placeholder="e.g. ₹200/500g, 10% Diwali combo discount"
                className="w-full rounded-xl border border-[#EADFD7] px-3 py-2 text-sm"
              />
            </div>

            <button
              type="button"
              disabled={loading}
              onClick={generate}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#5B2146] to-[#D96B43] px-4 py-2.5 text-sm font-bold text-white"
            >
              <Sparkles className="h-4 w-4" />
              {loading ? 'Generating...' : 'Generate Content'}
            </button>
          </section>

          {/* Editable Output & Canva Free Posters */}
          <section className="space-y-4 rounded-2xl border border-[#EADFD7] bg-white p-5 shadow-xs">
            <h3 className="text-base font-extrabold text-[#2A1A24]">Editable Output</h3>
            <textarea
              rows={8}
              value={output}
              onChange={(e) => setOutput(e.target.value)}
              placeholder="Your generated content will appear here. You can edit it freely before copying or saving."
              className="w-full rounded-xl border border-[#EADFD7] bg-[#FAF7F2] p-3 text-sm"
            />
            <p className="text-[11px] text-[#7D6673]">
              Note: Generating content saves a draft here — it does not automatically post to social media.
            </p>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                disabled={!output}
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#EADFD7] bg-[#FAF7F2] px-3.5 py-2 text-xs font-bold text-[#5B2146] disabled:opacity-50"
              >
                {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                {copied ? 'Copied!' : 'Copy'}
              </button>
              <button
                type="button"
                disabled={!output}
                onClick={() =>
                  saveContentDraft({
                    contentType,
                    subject,
                    language: targetLang,
                    tone,
                    output,
                  })
                }
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#5B2146] px-3.5 py-2 text-xs font-bold text-white disabled:opacity-50"
              >
                <Save className="h-3.5 w-3.5" />
                Save Draft
              </button>
              <button
                type="button"
                disabled={loading}
                onClick={generate}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#EADFD7] px-3.5 py-2 text-xs font-bold text-[#4A3542]"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                Regenerate
              </button>
            </div>

            <div className="rounded-xl border border-[#EADFD7] bg-[#FAF7F2] p-3 text-xs">
              <p className="font-bold text-[#5B2146]">Free Poster & Flyer Design (Canva)</p>
              <p className="mt-1 text-[#4A3542]">
                Paste your generated text into free Canva templates to create Diwali flyers or WhatsApp posters.
              </p>
              <a
                href="https://www.canva.com/templates/"
                target="_blank"
                rel="noreferrer"
                className="mt-2 inline-flex items-center gap-1 font-bold text-[#D96B43] hover:underline"
              >
                Open Free Canva Templates <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </section>
        </div>

        {/* Saved Drafts */}
        {contentDrafts.length > 0 && (
          <section className="rounded-2xl border border-[#EADFD7] bg-white p-5 shadow-xs">
            <h3 className="text-sm font-extrabold text-[#5B2146]">
              Saved Content Drafts ({contentDrafts.length})
            </h3>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {contentDrafts.map((d) => (
                <div key={d.id} className="rounded-xl border border-[#EADFD7] bg-[#FAF7F2] p-3 text-xs">
                  <p className="font-bold text-[#D96B43]">{d.contentType}</p>
                  <p className="mt-1 whitespace-pre-line text-[#2A1A24]">{d.output}</p>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </StudioShell>
  );
}
