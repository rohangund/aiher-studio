'use client';

import { useState } from 'react';
import { Settings, Globe, UserCheck, ShieldCheck, Trash2, HelpCircle } from 'lucide-react';
import StudioShell from '@/components/StudioShell';
import { useStudio } from '@/context/StudioContext';
import { LANGUAGE_LABELS } from '@/lib/translations';
import { Language } from '@/lib/types';

export default function SettingsPage() {
  const {
    language,
    setLanguage,
    userEmail,
    signInWithOtp,
    signOut,
    isSupabaseReady,
    aiUsageCount,
    aiMonthlyFreeLimit,
    resetAllLocalData,
  } = useStudio();

  const [emailInput, setEmailInput] = useState('');
  const [authMessage, setAuthMessage] = useState('');
  const [confirmReset, setConfirmReset] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailInput.trim()) return;
    const res = await signInWithOtp(emailInput.trim());
    setAuthMessage(res.message);
  };

  return (
    <StudioShell>
      <div className="space-y-6">
        <div className="grid gap-6 md:grid-cols-2">
          {/* Language & Account */}
          <section className="space-y-4 rounded-2xl border border-[#EADFD7] bg-white p-5 shadow-xs">
            <h2 className="flex items-center gap-2 text-base font-extrabold text-[#2A1A24]">
              <Settings className="h-5 w-5 text-[#5B2146]" />
              Account &amp; Language Settings
            </h2>

            <div>
              <p className="mb-2 flex items-center gap-1.5 text-xs font-bold text-[#4A3542]">
                <Globe className="h-4 w-4 text-[#D96B43]" />
                Preferred Language (Saved Automatically)
              </p>
              <div className="flex gap-2">
                {(['mr', 'hi', 'en'] as Language[]).map((lang) => (
                  <button
                    key={lang}
                    type="button"
                    onClick={() => setLanguage(lang)}
                    className={`rounded-xl px-4 py-2 text-xs font-bold ${
                      language === lang
                        ? 'bg-[#5B2146] text-white'
                        : 'border border-[#EADFD7] bg-[#FAF7F2] text-[#4A3542]'
                    }`}
                  >
                    {LANGUAGE_LABELS[lang]}
                  </button>
                ))}
              </div>
            </div>

            <div className="border-t border-[#EADFD7] pt-4">
              <p className="flex items-center gap-1.5 text-xs font-bold text-[#4A3542]">
                <UserCheck className="h-4 w-4 text-[#4F7762]" />
                Supabase Cloud Account
              </p>
              {userEmail ? (
                <div className="mt-2 flex items-center justify-between rounded-xl bg-emerald-50 p-3 text-xs">
                  <span className="font-bold text-emerald-900">Signed in as {userEmail}</span>
                  <button
                    type="button"
                    onClick={signOut}
                    className="rounded-lg bg-white px-3 py-1 font-bold text-rose-700"
                  >
                    Sign Out
                  </button>
                </div>
              ) : isSupabaseReady ? (
                <form onSubmit={handleLogin} className="mt-2 flex gap-2">
                  <input
                    type="email"
                    required
                    value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                    placeholder="Enter email for Magic Link login"
                    className="flex-1 rounded-xl border border-[#EADFD7] px-3 py-2 text-xs"
                  />
                  <button
                    type="submit"
                    className="rounded-xl bg-[#5B2146] px-4 py-2 text-xs font-bold text-white"
                  >
                    Send Link
                  </button>
                </form>
              ) : (
                <p className="mt-2 text-xs text-[#7D6673]">
                  Supabase keys are not configured yet. Your studio runs in Free Local Mode.
                </p>
              )}
              {authMessage && <p className="mt-2 text-xs font-semibold text-[#5B2146]">{authMessage}</p>}
            </div>
          </section>

          {/* Free-First Plan & Usage Transparency */}
          <section className="space-y-4 rounded-2xl border border-[#EADFD7] bg-white p-5 shadow-xs">
            <h3 className="flex items-center gap-2 text-base font-extrabold text-[#2A1A24]">
              <ShieldCheck className="h-5 w-5 text-[#4F7762]" />
              Free-First Plan &amp; AI Quota
            </h3>
            <div className="rounded-xl bg-[#FAF7F2] p-4 text-xs text-[#4A3542]">
              <p className="font-extrabold text-[#5B2146]">Current Plan: Essential Studio (₹0 Free)</p>
              <ul className="mt-2 list-disc space-y-1 pl-4">
                <li>Business Profile &amp; Shareable Store: Free</li>
                <li>Sell &amp; Buy Marketplace: Free</li>
                <li>WhatsApp Click-to-Chat &amp; Social Links: Free</li>
                <li>Excel &amp; Tally CSV/XLSX Exports: Free</li>
                <li>Government Schemes &amp; Learning Center: Free</li>
                <li>
                  AI Assistant Quota: <strong>{aiUsageCount}</strong> / {aiMonthlyFreeLimit} monthly
                  requests used
                </li>
              </ul>
            </div>

            <div className="border-t border-[#EADFD7] pt-3">
              {!confirmReset ? (
                <button
                  type="button"
                  onClick={() => setConfirmReset(true)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2 text-xs font-bold text-rose-700"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Reset Local Browser Data
                </button>
              ) : (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      resetAllLocalData();
                      setConfirmReset(false);
                    }}
                    className="rounded-xl bg-rose-600 px-3.5 py-2 text-xs font-bold text-white"
                  >
                    Confirm Reset
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmReset(false)}
                    className="rounded-xl bg-[#FAF7F2] px-3 py-2 text-xs font-bold text-[#4A3542]"
                  >
                    Cancel
                  </button>
                </div>
              )}
            </div>
          </section>
        </div>

        {/* Help & FAQs */}
        <section className="rounded-2xl border border-[#EADFD7] bg-white p-5 shadow-xs">
          <h3 className="flex items-center gap-2 text-sm font-extrabold text-[#2A1A24]">
            <HelpCircle className="h-4 w-4 text-[#D96B43]" />
            Help &amp; Quick FAQs
          </h3>
          <div className="mt-3 grid gap-3 sm:grid-cols-2 text-xs text-[#4A3542]">
            <div className="rounded-xl bg-[#FAF7F2] p-3">
              <strong className="text-[#5B2146]">Can I both sell and buy?</strong>
              <p className="mt-1">
                Yes! Use <strong>Sell Products</strong> to list your items/services and{' '}
                <strong>Buy Marketplace</strong> to shop from other women entrepreneurs.
              </p>
            </div>
            <div className="rounded-xl bg-[#FAF7F2] p-3">
              <strong className="text-[#5B2146]">Do I need to pay for WhatsApp or Excel?</strong>
              <p className="mt-1">
                No. WhatsApp click-to-chat links and Excel/Tally CSV exports work at ₹0 cost.
              </p>
            </div>
          </div>
        </section>
      </div>
    </StudioShell>
  );
}
