'use client';

import { useState } from 'react';
import { Bot, Send, Sparkles } from 'lucide-react';
import StudioShell from '@/components/StudioShell';
import { Card, PageHeader, StatusBadge } from '@/components/ui/primitives';
import { useStudio } from '@/context/StudioContext';

const SUGGESTED_PROMPTS = [
  'Help me calculate a fair selling price for 500g Homemade Kala Masala',
  'Write a festive Diwali Faral WhatsApp message in Marathi and English',
  'How should I organize my daily income & expense records for a Mudra loan?',
  'Suggest 3 Instagram post ideas for a tailoring & boutique business',
];

export default function AiAssistantPage() {
  const { language, business, myListings, ledger, aiUsageCount, aiMonthlyFreeLimit, incrementAiUsage } =
    useStudio();

  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Array<{ role: 'user' | 'assistant'; text: string }>>([]);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const sendMessage = async (promptText: string) => {
    if (!promptText.trim() || loading) return;
    setErrorMsg('');
    setMessages((prev) => [...prev, { role: 'user', text: promptText.trim() }]);
    setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/ai-copilot', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mode: 'assistant',
          language,
          prompt: `Business: ${business.businessName || 'New Business'} (${business.category}, ${business.city}). Listings: ${myListings.length}. Ledger entries: ${ledger.length}. Question: ${promptText.trim()}`,
        }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || 'Request failed');
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          text:
            json.source === 'offline-template'
              ? `[Demo Mode — Add GEMINI_API_KEY in .env.local for live AI]\n\n${json.text}`
              : json.text,
        },
      ]);
      incrementAiUsage();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <StudioShell>
      <PageHeader
        title="AI Business Assistant"
        description="Context-aware assistant for listings, pricing, translations, and business planning."
        breadcrumbs={[{ label: 'Studio', href: '/studio' }, { label: 'AI Assistant' }]}
        actions={
          <StatusBadge variant="plum">
            Free Quota: {aiUsageCount} / {aiMonthlyFreeLimit}
          </StatusBadge>
        }
      />

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="flex flex-col lg:col-span-2">
          <div className="flex-1 space-y-3 overflow-y-auto rounded-xl bg-[#FAF7F2] p-4 min-h-[320px] max-h-[460px]">
            {messages.length === 0 ? (
              <div className="flex h-full flex-col items-center justify-center py-10 text-center">
                <Bot className="h-8 w-8 text-[#5B2146]" />
                <p className="mt-2 text-sm font-bold text-[#1F1620]">
                  Ask your AI Business Co-Pilot
                </p>
                <p className="mt-1 max-w-md text-xs text-[#6B5662]">
                  Responds in English, Hindi, or Marathi based on your selected language. Never
                  invents sales figures or legal guarantees.
                </p>
              </div>
            ) : (
              messages.map((m, idx) => (
                <div
                  key={idx}
                  className={`rounded-xl p-3.5 text-xs leading-relaxed whitespace-pre-line ${
                    m.role === 'user'
                      ? 'ml-10 bg-[#5B2146] text-white'
                      : 'mr-10 border border-[#E8DDD5] bg-white text-[#1F1620]'
                  }`}
                >
                  {m.text}
                </div>
              ))
            )}
            {loading && (
              <div className="mr-10 rounded-xl border border-[#E8DDD5] bg-white p-3 text-xs text-[#6B5662]">
                Thinking...
              </div>
            )}
          </div>

          {errorMsg && <p className="mt-2 text-xs font-semibold text-rose-600">{errorMsg}</p>}

          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(input);
            }}
            className="mt-3 flex gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your business question..."
              className="flex-1 rounded-xl border border-[#E8DDD5] px-3.5 py-2.5 text-sm focus:border-[#5B2146] focus:outline-none"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#5B2146] px-4 py-2.5 text-xs font-semibold text-white disabled:opacity-50"
            >
              <Send className="h-3.5 w-3.5" />
              Send
            </button>
          </form>
        </Card>

        <Card>
          <h3 className="flex items-center gap-1.5 text-sm font-bold text-[#1F1620]">
            <Sparkles className="h-4 w-4 text-[#D96B43]" />
            Suggested Prompts
          </h3>
          <div className="mt-3 space-y-2">
            {SUGGESTED_PROMPTS.map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => sendMessage(p)}
                className="w-full rounded-xl border border-[#E8DDD5] bg-[#FAF7F2] p-3 text-left text-xs font-medium text-[#3D2B36] hover:border-[#5B2146]/40"
              >
                {p}
              </button>
            ))}
          </div>
        </Card>
      </div>
    </StudioShell>
  );
}
