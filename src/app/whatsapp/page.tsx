'use client';

import { useState } from 'react';
import { MessageCircle, Copy, Check, Save, ExternalLink, Info } from 'lucide-react';
import StudioShell from '@/components/StudioShell';
import { useStudio } from '@/context/StudioContext';
import { Language } from '@/lib/types';

const BUILTIN_TEMPLATES: Array<{
  title: string;
  category: 'promo' | 'festival' | 'order_confirm' | 'follow_up' | 'payment_reminder';
  text: Record<Language, string>;
}> = [
  {
    title: 'Festival / Diwali Faral Offer',
    category: 'festival',
    text: {
      mr: '🪔 *दिवाळी फराळ व घरगुती मसाले बुकिंग सुरू!* 🪔\nशुद्ध तुपातील चकली, बेसन लाडू, करंजी आणि काळा मसाला घरपोच उपलब्ध.\nऑर्डर करण्यासाठी आत्ताच रिप्लाय करा!',
      hi: '🪔 *दिवाली फराळ व घरगुती मसाले बुकिंग शुरू!* 🪔\nशुद्ध घी की चकली, बेसन लड्डू, करंजी और काला मसाला होम डिलीवरी उपलब्ध।\nऑर्डर के लिए अभी रिप्लाई करें!',
      en: '🪔 *Festive Faral & Homemade Masala Orders Open!* 🪔\nFreshly prepared pure ghee Chakli, Besan Ladoo, Karanji & Kala Masala.\nReply here to book your family pack!',
    },
  },
  {
    title: 'Order Confirmation',
    category: 'order_confirm',
    text: {
      mr: '🙏 धन्यवाद! तुमची ऑर्डर कन्फर्म झाली आहे. आम्ही ताजे उत्पादन तयार करून लवकरच डिलिव्हरीची वेळ कळवतो.',
      hi: '🙏 धन्यवाद! आपका ऑर्डर कन्फर्म हो गया है। हम ताज़ा उत्पाद तैयार करके जल्द ही डिलीवरी की जानकारी देंगे।',
      en: '🙏 Thank you! Your order is confirmed. We are preparing it fresh and will share delivery updates shortly.',
    },
  },
  {
    title: 'Customer Follow-Up',
    category: 'follow_up',
    text: {
      mr: 'नमस्कार! तुम्हाला आमचे उत्पादन कसे वाटले? तुमचा अभिप्राय आमच्यासाठी खूप महत्त्वाचा आहे. 😊',
      hi: 'नमस्ते! आपको हमारा उत्पाद कैसा लगा? आपका फीडबैक हमारे लिए बहुत महत्वपूर्ण है। 😊',
      en: 'Namaste! How did you like our product? Your feedback helps our women-led business grow. 😊',
    },
  },
  {
    title: 'Polite Payment Reminder',
    category: 'payment_reminder',
    text: {
      mr: 'नमस्कार! तुमच्या मागील ऑर्डरचे पेमेंट बाकी असल्यास कृपया UPI द्वारे पूर्ण करावे ही विनंती. धन्यवाद!',
      hi: 'नमस्ते! आपके पिछले ऑर्डर का भुगतान शेष हो तो कृपया UPI द्वारा पूरा करें। धन्यवाद!',
      en: 'Namaste! A gentle reminder for your pending order payment via UPI. Thank you for supporting us!',
    },
  },
];

export default function WhatsAppStudioPage() {
  const { language, business, myListings, whatsappTemplates, saveWhatsAppTemplate } = useStudio();

  const [selectedLang, setSelectedLang] = useState<Language>(language);
  const [targetPhone, setTargetPhone] = useState(business.whatsappNumber || '');
  const [message, setMessage] = useState(BUILTIN_TEMPLATES[0].text[language]);
  const [templateTitle, setTemplateTitle] = useState('');
  const [copied, setCopied] = useState(false);

  const cleanPhone = targetPhone.replace(/\D/g, '');
  const waLink = cleanPhone
    ? `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`
    : `https://wa.me/?text=${encodeURIComponent(message)}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(message);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <StudioShell>
      <div className="space-y-6">
        {/* Important Click-to-Chat Notice */}
        <div className="flex items-start gap-3 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4 text-xs text-emerald-950">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
          <div>
            <strong>How WhatsApp Studio Works (₹0 Free):</strong> Clicking{' '}
            <strong>Open in WhatsApp</strong> uses official click-to-chat (`wa.me`) to open
            WhatsApp with your pre-filled message. It never sends messages automatically without
            your tap.
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Message Composer */}
          <section className="space-y-4 rounded-2xl border border-[#EADFD7] bg-white p-5 shadow-xs">
            <h2 className="flex items-center gap-2 text-base font-extrabold text-[#2A1A24]">
              <MessageCircle className="h-5 w-5 text-emerald-600" />
              WhatsApp Message & Link Builder
            </h2>

            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-bold text-[#4A3542]">
                  Customer / Business WhatsApp No.
                </label>
                <input
                  type="text"
                  value={targetPhone}
                  onChange={(e) => setTargetPhone(e.target.value)}
                  placeholder="Optional: 9198XXXXXXXX"
                  className="w-full rounded-xl border border-[#EADFD7] px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold text-[#4A3542]">
                  Template Language
                </label>
                <select
                  value={selectedLang}
                  onChange={(e) => setSelectedLang(e.target.value as Language)}
                  className="w-full rounded-xl border border-[#EADFD7] px-3 py-2 text-sm"
                >
                  <option value="mr">मराठी</option>
                  <option value="hi">हिंदी</option>
                  <option value="en">English</option>
                </select>
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold text-[#4A3542]">
                Quick-Fill from Your Products
              </label>
              <div className="flex flex-wrap gap-2">
                {myListings.slice(0, 4).map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() =>
                      setMessage(
                        `✨ *${p.title}* — ₹${p.price} / ${p.unit}\n${p.description}\n\nOrder from ${business.businessName || 'AIHer Studio'}!`
                      )
                    }
                    className="rounded-lg bg-[#FAF7F2] px-2.5 py-1 text-xs font-bold text-[#5B2146] hover:bg-[#F3ECE4]"
                  >
                    + {p.title}
                  </button>
                ))}
              </div>
            </div>

            <textarea
              rows={5}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full rounded-xl border border-[#EADFD7] bg-[#FAF7F2] p-3 text-sm"
            />

            <div className="flex flex-wrap gap-2">
              <a
                href={waLink}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-emerald-700"
              >
                <MessageCircle className="h-4 w-4" />
                Open in WhatsApp
              </a>

              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#EADFD7] bg-[#FAF7F2] px-4 py-2.5 text-xs font-bold text-[#5B2146]"
              >
                {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                {copied ? 'Copied!' : 'Copy Text'}
              </button>
            </div>

            {/* Save Custom Template */}
            <div className="flex gap-2 border-t border-[#EADFD7] pt-3">
              <input
                type="text"
                value={templateTitle}
                onChange={(e) => setTemplateTitle(e.target.value)}
                placeholder="Save as template name..."
                className="flex-1 rounded-xl border border-[#EADFD7] px-3 py-1.5 text-xs"
              />
              <button
                type="button"
                onClick={() => {
                  if (!templateTitle.trim()) return;
                  saveWhatsAppTemplate({
                    title: templateTitle.trim(),
                    category: 'promo',
                    language: selectedLang,
                    message,
                  });
                  setTemplateTitle('');
                }}
                className="inline-flex items-center gap-1 rounded-xl bg-[#5B2146] px-3 py-1.5 text-xs font-bold text-white"
              >
                <Save className="h-3.5 w-3.5" />
                Save
              </button>
            </div>
          </section>

          {/* Ready Templates & Official WhatsApp Business Link */}
          <div className="space-y-4">
            <section className="rounded-2xl border border-[#EADFD7] bg-white p-5 shadow-xs">
              <h3 className="text-sm font-extrabold text-[#2A1A24]">
                Ready-to-Use Templates ({selectedLang.toUpperCase()})
              </h3>
              <div className="mt-3 space-y-2.5">
                {BUILTIN_TEMPLATES.map((tpl) => (
                  <div
                    key={tpl.title}
                    className="rounded-xl border border-[#EADFD7] bg-[#FAF7F2]/60 p-3 text-xs"
                  >
                    <div className="flex items-center justify-between">
                      <strong className="text-[#5B2146]">{tpl.title}</strong>
                      <button
                        type="button"
                        onClick={() => setMessage(tpl.text[selectedLang])}
                        className="rounded-lg bg-white px-2.5 py-1 text-[11px] font-bold text-[#D96B43] shadow-2xs"
                      >
                        Use Template
                      </button>
                    </div>
                    <p className="mt-1 whitespace-pre-line text-[#4A3542]">
                      {tpl.text[selectedLang]}
                    </p>
                  </div>
                ))}

                {whatsappTemplates.map((wt) => (
                  <div key={wt.id} className="rounded-xl border border-[#EADFD7] bg-white p-3 text-xs">
                    <div className="flex items-center justify-between">
                      <strong className="text-[#5B2146]">{wt.title}</strong>
                      <button
                        type="button"
                        onClick={() => setMessage(wt.message)}
                        className="rounded-lg bg-[#FAF7F2] px-2.5 py-1 text-[11px] font-bold text-[#5B2146]"
                      >
                        Use
                      </button>
                    </div>
                    <p className="mt-1 whitespace-pre-line text-[#4A3542]">{wt.message}</p>
                  </div>
                ))}
              </div>
            </section>

            <a
              href="https://business.whatsapp.com/"
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between rounded-2xl border border-[#EADFD7] bg-white p-4 text-xs font-bold text-[#5B2146] shadow-xs hover:bg-[#FAF7F2]"
            >
              <span>Official WhatsApp Business App & Catalog Guide</span>
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </StudioShell>
  );
}
