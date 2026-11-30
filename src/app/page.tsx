'use client';

import Link from 'next/link';
import {
  ArrowRight,
  Bot,
  ShoppingBag,
  MessageCircle,
  FileSpreadsheet,
  Landmark,
  CheckCircle2,
  Sparkles,
  Store,
  ChevronDown,
} from 'lucide-react';
import { useState } from 'react';
import PublicLayout from '@/components/PublicLayout';
import { useStudio } from '@/context/StudioContext';

const CORE_FEATURES = [
  {
    icon: Store,
    title: 'My Business & Digital Storefront',
    desc: 'Create an editable business profile with hours, payment methods, WhatsApp, and Instagram links.',
  },
  {
    icon: ShoppingBag,
    title: 'Sell & Buy Together',
    desc: 'List homemade masala, Diwali faral, tailoring, or handicrafts — and buy from other women businesses.',
  },
  {
    icon: Bot,
    title: 'AI Business Co-Pilot',
    desc: 'Write product descriptions, translate into Marathi, Hindi, or English, and get pricing help.',
  },
  {
    icon: MessageCircle,
    title: 'WhatsApp & Social Studio',
    desc: 'Generate ready-to-share promotional messages, click-to-chat order links, and Instagram captions.',
  },
  {
    icon: FileSpreadsheet,
    title: 'Excel & Tally-Compatible Records',
    desc: 'Track daily income and expenses, import spreadsheets, and export clean XLSX or Tally CSV vouchers.',
  },
  {
    icon: Landmark,
    title: 'Government Schemes & Learning',
    desc: 'Discover PM MUDRA, Udyam, PMEGP, MAVIM, and beginner-friendly business guides.',
  },
];

const FAQS = [
  {
    q: 'Who can use AIHer Studio?',
    a: 'Women of every age and background — from first-time home cooks, masala/faral makers, tailors, and SHGs to established retail business owners.',
  },
  {
    q: 'Do I need coding or accounting knowledge?',
    a: 'No. Everything is designed with simple forms, Marathi/Hindi/English labels, and guided checklists.',
  },
  {
    q: 'Is AIHer Studio free to start?',
    a: 'Yes. Essential business profiles, product listings, WhatsApp sharing, Excel/Tally exports, learning guides, and government scheme directories are free.',
  },
];

export default function HomePage() {
  const { language } = useStudio();
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <PublicLayout>
      {/* Hero Section */}
      <section className="border-b border-[#E8DDD5] bg-white">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:py-20">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E8DDD5] bg-[#FAF7F2] px-3 py-1 text-xs font-semibold text-[#5B2146]">
              <Sparkles className="h-3.5 w-3.5 text-[#D96B43]" />
              English • हिंदी • मराठी
            </span>
            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#1F1620] sm:text-5xl sm:leading-[1.12]">
              {language === 'mr'
                ? 'तुमचा संपूर्ण व्यवसाय, एकाच स्मार्ट स्टुडिओमध्ये.'
                : language === 'hi'
                ? 'आपका पूरा व्यवसाय, एक ही स्मार्ट स्टूडियो में।'
                : 'Everything you need to run your business, in one studio.'}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#5C4754]">
              Built for women entrepreneurs across every stage — from home-based masala and Diwali
              faral makers to tailors, artisans, and growing businesses. Sell, buy, market on
              WhatsApp &amp; Instagram, and manage Excel/Tally records with free-first AI tools.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href="/register"
                className="inline-flex items-center gap-2 rounded-xl bg-[#5B2146] px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-[#431633]"
              >
                Start Your Business
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/studio"
                className="inline-flex items-center gap-2 rounded-xl border border-[#E8DDD5] bg-[#FAF7F2] px-6 py-3 text-sm font-semibold text-[#1F1620] hover:bg-[#F3ECE6]"
              >
                Explore the Studio
              </Link>
            </div>

            <div className="mt-6 flex flex-wrap gap-4 text-xs font-medium text-[#6B5662]">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[#4F7762]" /> No age restriction
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[#4F7762]" /> ₹0 Essential tools
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[#4F7762]" /> Works on mobile &amp; desktop
              </span>
            </div>
          </div>

          {/* Polished Studio Application Preview Card */}
          <div className="rounded-2xl border border-[#E8DDD5] bg-[#FAF7F2] p-4 shadow-sm">
            <div className="rounded-xl border border-[#E8DDD5] bg-white p-5">
              <div className="flex items-center justify-between border-b border-[#E8DDD5] pb-3">
                <div className="flex items-center gap-2">
                  <div className="h-3 w-3 rounded-full bg-[#D96B43]" />
                  <span className="text-xs font-bold text-[#5B2146]">AIHer Studio Workspace</span>
                </div>
                <span className="rounded-md bg-[#4F7762]/15 px-2 py-0.5 text-[10px] font-semibold text-[#3B5C4A]">
                  Live Preview
                </span>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3">
                <Link
                  href="/sell"
                  className="rounded-xl border border-[#E8DDD5] bg-[#FAF7F2] p-3 hover:border-[#5B2146]/40"
                >
                  <p className="text-xs font-bold text-[#5B2146]">Sell Products</p>
                  <p className="mt-1 text-[11px] text-[#6B5662]">
                    Masala, Diwali Faral, Tailoring &amp; Services
                  </p>
                </Link>
                <Link
                  href="/buy"
                  className="rounded-xl border border-[#E8DDD5] bg-[#FAF7F2] p-3 hover:border-[#5B2146]/40"
                >
                  <p className="text-xs font-bold text-[#D96B43]">Buy Marketplace</p>
                  <p className="mt-1 text-[11px] text-[#6B5662]">
                    Shop directly via WhatsApp &amp; Instagram
                  </p>
                </Link>
                <Link
                  href="/whatsapp"
                  className="rounded-xl border border-[#E8DDD5] bg-[#FAF7F2] p-3 hover:border-[#5B2146]/40"
                >
                  <p className="text-xs font-bold text-[#3B5C4A]">WhatsApp Studio</p>
                  <p className="mt-1 text-[11px] text-[#6B5662]">
                    1-click promo &amp; order templates
                  </p>
                </Link>
                <Link
                  href="/accounting"
                  className="rounded-xl border border-[#E8DDD5] bg-[#FAF7F2] p-3 hover:border-[#5B2146]/40"
                >
                  <p className="text-xs font-bold text-[#1F1620]">Excel &amp; Tally</p>
                  <p className="mt-1 text-[11px] text-[#6B5662]">
                    Import CSV/XLSX &amp; export Tally vouchers
                  </p>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Features Grid */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-bold tracking-tight text-[#1F1620] sm:text-3xl">
            One unified operating system for your business
          </h2>
          <p className="mt-2 text-sm text-[#5C4754]">
            No more juggling disconnected notebooks, calculators, and English-only apps.
          </p>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CORE_FEATURES.map((feat) => {
            const Icon = feat.icon;
            return (
              <div
                key={feat.title}
                className="rounded-xl border border-[#E8DDD5] bg-white p-5 shadow-[0_1px_2px_rgba(31,22,32,0.04)]"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#FAF7F2] text-[#5B2146]">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-base font-bold text-[#1F1620]">{feat.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#6B5662]">{feat.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* How It Works & Free-First Pricing */}
      <section className="border-y border-[#E8DDD5] bg-white">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-bold text-[#1F1620]">How it works</h2>
            <div className="mt-6 space-y-4">
              {[
                {
                  step: '01',
                  title: 'Set up your business profile',
                  desc: 'Add your business name, WhatsApp number, and Instagram page in 2 minutes.',
                },
                {
                  step: '02',
                  title: 'Add products & share promotions',
                  desc: 'List your products with ingredients & pricing, then share on WhatsApp & social media.',
                },
                {
                  step: '03',
                  title: 'Track accounts & explore schemes',
                  desc: 'Record sales/expenses for Excel & Tally and check MUDRA, Udyam & MAVIM support.',
                },
              ].map((s) => (
                <div key={s.step} className="flex gap-4 rounded-xl bg-[#FAF7F2] p-4">
                  <span className="text-sm font-extrabold text-[#D96B43]">{s.step}</span>
                  <div>
                    <h3 className="text-sm font-bold text-[#1F1620]">{s.title}</h3>
                    <p className="mt-1 text-xs text-[#6B5662]">{s.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-[#E8DDD5] bg-[#FAF7F2] p-7">
            <div>
              <span className="rounded-md bg-[#4F7762]/15 px-2.5 py-1 text-xs font-bold text-[#3B5C4A]">
                Free-First Philosophy
              </span>
              <h2 className="mt-3 text-2xl font-bold text-[#1F1620]">
                Essential Studio: ₹0 Forever
              </h2>
              <p className="mt-2 text-sm text-[#5C4754]">
                Every essential tool — business profile, selling, buying, WhatsApp click-to-chat,
                Excel &amp; Tally exports, learning guides, and scheme directory — is completely free.
              </p>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/pricing"
                className="rounded-xl bg-[#5B2146] px-5 py-2.5 text-xs font-semibold text-white"
              >
                View Pricing Details
              </Link>
              <Link
                href="/studio"
                className="rounded-xl border border-[#E8DDD5] bg-white px-5 py-2.5 text-xs font-semibold text-[#1F1620]"
              >
                Launch Studio
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
        <h2 className="text-center text-2xl font-bold text-[#1F1620]">Frequently Asked Questions</h2>
        <div className="mt-6 space-y-3">
          {FAQS.map((faq, idx) => (
            <div key={faq.q} className="rounded-xl border border-[#E8DDD5] bg-white">
              <button
                type="button"
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                className="flex w-full items-center justify-between px-5 py-4 text-left text-sm font-bold text-[#1F1620]"
              >
                <span>{faq.q}</span>
                <ChevronDown
                  className={`h-4 w-4 text-[#6B5662] transition ${
                    openFaq === idx ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {openFaq === idx && (
                <p className="border-t border-[#E8DDD5] px-5 py-3 text-xs leading-relaxed text-[#5C4754]">
                  {faq.a}
                </p>
              )}
            </div>
          ))}
        </div>
      </section>
    </PublicLayout>
  );
}
