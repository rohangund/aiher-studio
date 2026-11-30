'use client';

import { useState } from 'react';
import { Bot, Send, ExternalLink, Sparkles, Info } from 'lucide-react';
import StudioShell from '@/components/StudioShell';
import { useStudio } from '@/context/StudioContext';

const TOOL_DIRECTORY = [
  {
    category: 'Translation & Voice',
    name: 'Bhashini (Govt. of India)',
    purpose: 'Marathi & Hindi speech recognition and translation.',
    pricing: 'Free (Public Good)',
    accountRequired: 'No account needed for basic web use',
    url: 'https://bhashini.gov.in/',
    limits: 'Requires internet connection for cloud speech recognition.',
  },
  {
    category: 'Writing & Content',
    name: 'Google Gemini',
    purpose: 'Drafting product descriptions, WhatsApp promos, and Marathi/Hindi translations.',
    pricing: 'Freemium (Free tier available)',
    accountRequired: 'Google Account required',
    url: 'https://gemini.google.com/',
    limits: 'Rate limits apply on free tier; review AI outputs before sharing.',
  },
  {
    category: 'Writing & Planning',
    name: 'ChatGPT',
    purpose: 'Brainstorming business ideas, FAQs, and customer replies.',
    pricing: 'Freemium (Free tier + paid Plus)',
    accountRequired: 'OpenAI Account required',
    url: 'https://chatgpt.com/',
    limits: 'Free tier has usage caps on advanced models.',
  },
  {
    category: 'Images & Design',
    name: 'Canva',
    purpose: 'Creating Diwali flyers, product labels, price lists, and Instagram posts.',
    pricing: 'Freemium (Free plan + Pro)',
    accountRequired: 'Canva Account required',
    url: 'https://www.canva.com/',
    limits: 'Some templates/elements marked Pro require paid plan; stick to Free templates.',
  },
  {
    category: 'Accounting & Data',
    name: 'AIHer Excel & Tally Studio (Built-in)',
    purpose: 'Daily income/expense tracking, CSV/XLSX export, Tally mapping.',
    pricing: 'Free (Built into AIHer Studio)',
    accountRequired: 'Built-in (no extra account)',
    url: '/accounting',
    limits: 'Exports Tally-compatible files; does not live-sync with TallyPrime.',
  },
  {
    category: 'Data Analysis',
    name: 'Microsoft Power BI Desktop',
    purpose: 'Visualizing monthly profit & category charts from your Excel exports.',
    pricing: 'Free (Desktop Windows app)',
    accountRequired: 'Optional for local desktop reports',
    url: 'https://powerbi.microsoft.com/',
    limits: 'Windows Desktop app; cloud publishing requires a paid license.',
  },
];

export default function AiToolsPage() {
  const { language, business, myListings, ledger, aiUsageCount, aiMonthlyFreeLimit, incrementAiUsage } =
    useStudio();

  const [question, setQuestion] = useState('');
  const [messages, setMessages] = useState<Array<{ role: 'user' | 'assistant'; text: string }>>([]);
  const [loading, setLoading] = useState(false);

  const askAssistant = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!question.trim()) return;
    const q = question.trim();
    setMessages((prev) => [...prev, { role: 'user', text: q }]);
    setQuestion('');
    setLoading(true);

    try {
      const res = await fetch('/api/ai-copilot', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mode: 'assistant',
          language,
          prompt: `Business Context: Name="${business.businessName || 'Not set'}", Category="${business.category}", City="${business.city}", Listings=${myListings.length}, LedgerEntries=${ledger.length}. User Question: ${q}. Answer clearly and honestly; never invent sales figures or scheme eligibility.`,
        }),
      });
      const json = await res.json();
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          text:
            json.source === 'offline-template'
              ? `[Demo Mode — No GEMINI_API_KEY configured]\n\n${json.text}`
              : json.text || json.error || 'Unable to respond right now.',
        },
      ]);
      incrementAiUsage();
    } finally {
      setLoading(false);
    }
  };

  return (
    <StudioShell>
      <div className="space-y-6">
        {/* Contextual AI Assistant */}
        <section className="rounded-2xl border border-[#EADFD7] bg-white p-5 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#EADFD7] pb-3">
            <h2 className="flex items-center gap-2 text-base font-extrabold text-[#2A1A24]">
              <Bot className="h-5 w-5 text-[#5B2146]" />
              Contextual AI Business Assistant
            </h2>
            <span className="rounded-full bg-[#FAF7F2] px-3 py-1 text-xs font-bold text-[#5B2146]">
              Free Quota Used: {aiUsageCount} / {aiMonthlyFreeLimit}
            </span>
          </div>

          <div className="mt-3 max-h-64 space-y-2.5 overflow-y-auto rounded-xl bg-[#FAF7F2] p-3">
            {messages.length === 0 ? (
              <p className="text-xs text-[#7D6673]">
                Ask anything: &quot;Help me price my 500g Kala Masala&quot;, &quot;Write a Diwali Faral
                WhatsApp message in Marathi&quot;, or &quot;How should I organize my inventory?&quot;
              </p>
            ) : (
              messages.map((m, i) => (
                <div
                  key={i}
                  className={`rounded-xl p-3 text-xs whitespace-pre-line ${
                    m.role === 'user'
                      ? 'ml-8 bg-[#5B2146] text-white'
                      : 'mr-8 border border-[#EADFD7] bg-white text-[#2A1A24]'
                  }`}
                >
                  {m.text}
                </div>
              ))
            )}
          </div>

          <form onSubmit={askAssistant} className="mt-3 flex gap-2">
            <input
              type="text"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="Ask your AI business co-pilot..."
              className="flex-1 rounded-xl border border-[#EADFD7] px-3 py-2 text-sm focus:border-[#5B2146] focus:outline-none"
            />
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#5B2146] px-4 py-2 text-xs font-bold text-white disabled:opacity-50"
            >
              <Send className="h-3.5 w-3.5" />
              {loading ? 'Thinking...' : 'Ask'}
            </button>
          </form>
        </section>

        {/* Categorized AI Tools Directory */}
        <section className="space-y-3">
          <h3 className="flex items-center gap-2 text-sm font-extrabold uppercase tracking-wide text-[#5B2146]">
            <Sparkles className="h-4 w-4 text-[#D96B43]" />
            Curated AI & Business Tools Directory
          </h3>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {TOOL_DIRECTORY.map((tool) => (
              <div
                key={tool.name}
                className="flex flex-col justify-between rounded-2xl border border-[#EADFD7] bg-white p-4 shadow-xs"
              >
                <div>
                  <span className="rounded-full bg-[#FAF7F2] px-2.5 py-0.5 text-[10px] font-bold text-[#5B2146]">
                    {tool.category}
                  </span>
                  <h4 className="mt-2 text-sm font-extrabold text-[#2A1A24]">{tool.name}</h4>
                  <p className="mt-1 text-xs text-[#4A3542]">{tool.purpose}</p>
                  <p className="mt-2 text-[11px] font-bold text-[#4F7762]">{tool.pricing}</p>
                  <p className="mt-1 text-[11px] text-[#7D6673]">{tool.accountRequired}</p>
                  <p className="mt-1.5 flex items-start gap-1 text-[11px] text-[#7D6673]">
                    <Info className="mt-0.5 h-3 w-3 shrink-0" />
                    {tool.limits}
                  </p>
                </div>

                {tool.url.startsWith('/') ? (
                  <a
                    href={tool.url}
                    className="mt-3 inline-flex items-center justify-center rounded-xl bg-[#5B2146] px-3 py-2 text-xs font-bold text-white"
                  >
                    Open Built-in Tool
                  </a>
                ) : (
                  <a
                    href={tool.url}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-3 inline-flex items-center justify-center gap-1 rounded-xl border border-[#EADFD7] bg-[#FAF7F2] px-3 py-2 text-xs font-bold text-[#5B2146]"
                  >
                    Visit Official Site <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            ))}
          </div>
        </section>
      </div>
    </StudioShell>
  );
}
