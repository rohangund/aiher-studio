'use client';

import { useState } from 'react';
import { Share2, Camera, ExternalLink, Copy, Check, Calendar, Hash } from 'lucide-react';
import StudioShell from '@/components/StudioShell';
import { useStudio } from '@/context/StudioContext';

const WEEKLY_IDEAS = [
  { day: 'Monday', topic: 'Behind the Scenes — Making fresh Kala Masala / Faral in your kitchen' },
  { day: 'Wednesday', topic: 'Customer Testimonial or Repeat Order Story' },
  { day: 'Friday', topic: 'Weekend / Festival Combo Offer + WhatsApp Order Link' },
  { day: 'Sunday', topic: 'Meet the Founder / Women SHG Team Story' },
];

const HASHTAGS =
  '#WomenEntrepreneurs #VocalForLocal #HandmadeInIndia #HomemadeMasala #DiwaliFaral #MahilaBachatGat #AIHerStudio #PuneBusiness';

export default function SocialMediaPage() {
  const { business, saveBusiness, contentDrafts } = useStudio();
  const [ig, setIg] = useState(business.instagramUrl);
  const [fb, setFb] = useState(business.facebookUrl);
  const [yt, setYt] = useState(business.youtubeUrl);
  const [saved, setSaved] = useState(false);
  const [copiedTags, setCopiedTags] = useState(false);

  const handleSaveLinks = (e: React.FormEvent) => {
    e.preventDefault();
    saveBusiness({ ...business, instagramUrl: ig, facebookUrl: fb, youtubeUrl: yt });
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const copyHashtags = () => {
    navigator.clipboard.writeText(HASHTAGS);
    setCopiedTags(true);
    setTimeout(() => setCopiedTags(false), 2000);
  };

  return (
    <StudioShell>
      <div className="space-y-6">
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Connected Social Profiles */}
          <form
            onSubmit={handleSaveLinks}
            className="space-y-4 rounded-2xl border border-[#EADFD7] bg-white p-5 shadow-xs"
          >
            <h2 className="flex items-center gap-2 text-base font-extrabold text-[#2A1A24]">
              <Share2 className="h-5 w-5 text-[#5B2146]" />
              Your Social Media Profiles
            </h2>
            <p className="text-xs text-[#7D6673]">
              Connect your Instagram, Facebook, and YouTube links so customers in the Buy Marketplace
              can visit your pages directly.
            </p>

            <div>
              <label className="mb-1 block text-xs font-bold text-[#4A3542]">Instagram Page URL</label>
              <input
                type="url"
                value={ig}
                onChange={(e) => setIg(e.target.value)}
                placeholder="https://instagram.com/yourpage"
                className="w-full rounded-xl border border-[#EADFD7] px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold text-[#4A3542]">Facebook Page URL</label>
              <input
                type="url"
                value={fb}
                onChange={(e) => setFb(e.target.value)}
                placeholder="https://facebook.com/yourpage"
                className="w-full rounded-xl border border-[#EADFD7] px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold text-[#4A3542]">YouTube Channel URL</label>
              <input
                type="url"
                value={yt}
                onChange={(e) => setYt(e.target.value)}
                placeholder="https://youtube.com/@yourchannel"
                className="w-full rounded-xl border border-[#EADFD7] px-3 py-2 text-sm"
              />
            </div>

            <div className="flex items-center gap-3">
              <button
                type="submit"
                className="rounded-xl bg-[#5B2146] px-4 py-2 text-xs font-bold text-white"
              >
                Save Social Links
              </button>
              {saved && <span className="text-xs font-bold text-[#4F7762]">Saved!</span>}
            </div>

            <div className="flex flex-wrap gap-2 pt-2">
              {ig && (
                <a
                  href={ig}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 rounded-xl bg-gradient-to-r from-fuchsia-600 to-[#D96B43] px-3 py-1.5 text-xs font-bold text-white"
                >
                  <Camera className="h-3.5 w-3.5" /> Open Instagram <ExternalLink className="h-3 w-3" />
                </a>
              )}
              {fb && (
                <a
                  href={fb}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 rounded-xl bg-blue-600 px-3 py-1.5 text-xs font-bold text-white"
                >
                  Open Facebook <ExternalLink className="h-3 w-3" />
                </a>
              )}
              {yt && (
                <a
                  href={yt}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 rounded-xl bg-red-600 px-3 py-1.5 text-xs font-bold text-white"
                >
                  Open YouTube <ExternalLink className="h-3 w-3" />
                </a>
              )}
            </div>
          </form>

          {/* Content Calendar & Hashtags */}
          <div className="space-y-4">
            <section className="rounded-2xl border border-[#EADFD7] bg-white p-5 shadow-xs">
              <h3 className="flex items-center gap-2 text-sm font-extrabold text-[#2A1A24]">
                <Calendar className="h-4 w-4 text-[#D96B43]" />
                Simple Weekly Content Calendar
              </h3>
              <div className="mt-3 space-y-2">
                {WEEKLY_IDEAS.map((item) => (
                  <div key={item.day} className="rounded-xl bg-[#FAF7F2] p-3 text-xs">
                    <span className="font-extrabold text-[#5B2146]">{item.day}: </span>
                    <span className="text-[#4A3542]">{item.topic}</span>
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-2xl border border-[#EADFD7] bg-white p-5 shadow-xs">
              <div className="flex items-center justify-between">
                <h3 className="flex items-center gap-2 text-sm font-extrabold text-[#2A1A24]">
                  <Hash className="h-4 w-4 text-[#4F7762]" />
                  Reusable Hashtags
                </h3>
                <button
                  type="button"
                  onClick={copyHashtags}
                  className="inline-flex items-center gap-1 rounded-lg bg-[#FAF7F2] px-2.5 py-1 text-xs font-bold text-[#5B2146]"
                >
                  {copiedTags ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                  {copiedTags ? 'Copied!' : 'Copy'}
                </button>
              </div>
              <p className="mt-2 text-xs text-[#4A3542]">{HASHTAGS}</p>
            </section>
          </div>
        </div>

        {/* Saved Drafts Ready to Share Manually */}
        <section className="rounded-2xl border border-[#EADFD7] bg-white p-5 shadow-xs">
          <h3 className="text-sm font-extrabold text-[#5B2146]">
            Saved Captions & Posts ({contentDrafts.length})
          </h3>
          <p className="mt-1 text-xs text-[#7D6673]">
            Manual sharing is enabled by default — copy any saved caption below and paste it into Instagram or Facebook.
          </p>
          {contentDrafts.length > 0 && (
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {contentDrafts.map((d) => (
                <div key={d.id} className="rounded-xl border border-[#EADFD7] bg-[#FAF7F2] p-3 text-xs">
                  <p className="font-bold text-[#D96B43]">{d.contentType}</p>
                  <p className="mt-1 whitespace-pre-line text-[#2A1A24]">{d.output}</p>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </StudioShell>
  );
}
