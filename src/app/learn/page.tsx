'use client';

import { useState } from 'react';
import { GraduationCap, BookOpen, CheckSquare, HelpCircle, Sparkles } from 'lucide-react';
import StudioShell from '@/components/StudioShell';
import { useStudio } from '@/context/StudioContext';

const LESSONS = [
  {
    id: 'low-investment',
    title: {
      mr: 'कमी भांडवलात व्यवसाय कसा सुरू करावा?',
      hi: 'कम निवेश में व्यवसाय कैसे शुरू करें?',
      en: 'How to Start a Business with Low Investment',
    },
    steps: [
      'Start with a skill or recipe you already know (masala, faral, tailoring, tutoring).',
      'Test with 5–10 neighbors or WhatsApp contacts before buying bulk stock.',
      'Use free WhatsApp Business & AIHer Studio instead of paid websites.',
    ],
  },
  {
    id: 'cost-pricing',
    title: {
      mr: 'खर्च व योग्य किंमत (Pricing) कशी ठरवावी?',
      hi: 'लागत और सही कीमत (Pricing) कैसे तय करें?',
      en: 'Calculating Costs, Labor & Selling Price',
    },
    steps: [
      'Add Raw Material + Packaging + Gas/Electricity + Your Labor Hours.',
      'Add a fair 20%–30% profit margin so your business grows sustainably.',
      'Never forget to count your own time and labor!',
    ],
  },
  {
    id: 'phone-photo',
    title: {
      mr: 'मोबाईलने उत्पादनाचे आकर्षक फोटो कसे काढावेत?',
      hi: 'मोबाइल से उत्पाद की अच्छी फ़ोटो कैसे लें?',
      en: 'Product Photography Using Just Your Phone',
    },
    steps: [
      'Shoot near a bright window during daytime (natural light beats flash).',
      'Use a clean, plain cloth or wooden surface as the background.',
      'Show packaging clearly plus a close-up of the actual masala/faral.',
    ],
  },
  {
    id: 'whatsapp-basics',
    title: {
      mr: 'WhatsApp Business व डिजिटल पेमेंट',
      hi: 'WhatsApp Business और डिजिटल पेमेंट',
      en: 'WhatsApp Business & Digital Payments (UPI)',
    },
    steps: [
      'Set up a clear profile photo, business hours, and product catalog.',
      'Use UPI QR codes (PhonePe/GPay/Paytm) for instant ₹0-fee payments.',
      'Record every sale immediately in Excel & Tally inside AIHer Studio.',
    ],
  },
];

const GLOSSARY = [
  {
    term: 'Revenue vs. Profit',
    meaning:
      'Revenue is total money received from sales. Profit is what remains AFTER subtracting raw materials, packaging, and expenses.',
  },
  {
    term: 'Unit Cost',
    meaning: 'The exact cost to make 1 packet or 1 service (Material + Labor + Packing).',
  },
  {
    term: 'Working Capital',
    meaning: 'Day-to-day cash needed to buy ingredients/stock before customers pay you.',
  },
  {
    term: 'Udyam Registration',
    meaning:
      'Free Government of India registration for MSMEs that helps unlock MUDRA loans and schemes.',
  },
];

export default function LearnPage() {
  const { language } = useStudio();
  const [checked, setChecked] = useState<Record<string, boolean>>({});

  return (
    <StudioShell>
      <div className="space-y-6">
        <section className="rounded-2xl bg-gradient-to-r from-[#5B2146] to-[#D96B43] p-5 text-white shadow-xs">
          <h2 className="flex items-center gap-2 text-lg font-extrabold">
            <GraduationCap className="h-5 w-5" />
            Expertise & Beginner Learning Center
          </h2>
          <p className="mt-1 text-xs text-white/90">
            Practical, step-by-step guides for Indian home-based businesses, SHGs, artisans, and
            growing entrepreneurs — no jargon, ₹0 free.
          </p>
        </section>

        {/* Step-by-step Lessons */}
        <div className="grid gap-4 md:grid-cols-2">
          {LESSONS.map((lesson) => (
            <div
              key={lesson.id}
              className="rounded-2xl border border-[#EADFD7] bg-white p-5 shadow-xs"
            >
              <h3 className="flex items-center gap-2 text-sm font-extrabold text-[#5B2146]">
                <BookOpen className="h-4 w-4 text-[#D96B43]" />
                {lesson.title[language]}
              </h3>
              <ul className="mt-3 space-y-2 text-xs text-[#4A3542]">
                {lesson.steps.map((step, i) => {
                  const key = `${lesson.id}-${i}`;
                  return (
                    <li key={key} className="flex items-start gap-2">
                      <button
                        type="button"
                        onClick={() => setChecked((p) => ({ ...p, [key]: !p[key] }))}
                        className="mt-0.5 text-[#4F7762]"
                      >
                        <CheckSquare className="h-4 w-4" />
                      </button>
                      <span className={checked[key] ? 'line-through text-[#7D6673]' : ''}>
                        {step}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>

        {/* Business Glossary */}
        <section className="rounded-2xl border border-[#EADFD7] bg-white p-5 shadow-xs">
          <h3 className="flex items-center gap-2 text-sm font-extrabold text-[#2A1A24]">
            <HelpCircle className="h-4 w-4 text-[#5B2146]" />
            Simple Business Glossary
          </h3>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            {GLOSSARY.map((g) => (
              <div key={g.term} className="rounded-xl bg-[#FAF7F2] p-3 text-xs">
                <p className="font-extrabold text-[#5B2146]">{g.term}</p>
                <p className="mt-1 text-[#4A3542]">{g.meaning}</p>
              </div>
            ))}
          </div>
          <p className="mt-3 flex items-center gap-1.5 text-[11px] text-[#7D6673]">
            <Sparkles className="h-3.5 w-3.5 text-[#D96B43]" />
            Microsoft &amp; LinkedIn free Career Essentials courses are also linked in the Schemes
            &amp; Community section.
          </p>
        </section>
      </div>
    </StudioShell>
  );
}
