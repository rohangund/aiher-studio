import Link from 'next/link';
import PublicLayout from '@/components/PublicLayout';
import { CheckCircle2 } from 'lucide-react';

export default function PricingPage() {
  return (
    <PublicLayout>
      <section className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
        <div className="text-center">
          <h1 className="text-3xl font-extrabold text-[#1F1620]">Affordable, Free-First Pricing</h1>
          <p className="mt-2 text-sm text-[#5C4754]">
            Essential business tools are free so every woman can start and grow without upfront cost.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border-2 border-[#5B2146] bg-white p-7 shadow-xs">
            <span className="rounded-md bg-[#4F7762]/15 px-2.5 py-1 text-xs font-bold text-[#3B5C4A]">
              Available Now
            </span>
            <h2 className="mt-3 text-xl font-bold text-[#1F1620]">Essential Studio</h2>
            <p className="mt-1 text-3xl font-extrabold text-[#5B2146]">₹0</p>
            <ul className="mt-5 space-y-2.5 text-xs text-[#4A3542]">
              {[
                'Business Profile & Shareable Storefront',
                'Product & Service Listings (Sell & Buy)',
                'WhatsApp Click-to-Chat & Social Links',
                'Excel (.xlsx) & Tally CSV Exports',
                'Government Schemes & Learning Center',
                'Free Monthly AI Assistant Quota',
              ].map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#4F7762]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <Link
              href="/studio"
              className="mt-6 inline-flex w-full justify-center rounded-xl bg-[#5B2146] py-2.5 text-xs font-semibold text-white"
            >
              Start Free Now
            </Link>
          </div>

          <div className="rounded-2xl border border-[#E8DDD5] bg-white p-7">
            <span className="rounded-md bg-[#FAF7F2] px-2.5 py-1 text-xs font-bold text-[#6B5662]">
              Optional Future Add-ons
            </span>
            <h2 className="mt-3 text-xl font-bold text-[#1F1620]">Growth &amp; Institutional</h2>
            <p className="mt-1 text-sm font-semibold text-[#6B5662]">
              Only when optional paid AI or external integrations are enabled
            </p>
            <ul className="mt-5 space-y-2.5 text-xs text-[#6B5662]">
              <li>• Higher AI generation quotas</li>
              <li>• Official WhatsApp Business API messaging (requires Meta approval)</li>
              <li>• Multi-branch SHG federation analytics</li>
            </ul>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
