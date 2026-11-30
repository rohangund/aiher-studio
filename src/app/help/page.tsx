'use client';

import Link from 'next/link';
import { HelpCircle, ExternalLink } from 'lucide-react';
import StudioShell from '@/components/StudioShell';
import { Card, PageHeader } from '@/components/ui/primitives';

const GOOGLE_FORM_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSfhvNWJcW8I_mcRa0IEJzxxEK6s5KmoS7ud_gsmL6QuE-i5FA/viewform';

export default function HelpPage() {
  return (
    <StudioShell>
      <PageHeader
        title="Help & Support"
        description="Guides, FAQs, and community support for AIHer Studio."
        breadcrumbs={[{ label: 'Studio', href: '/studio' }, { label: 'Help & Support' }]}
      />

      <div className="grid gap-5 md:grid-cols-2">
        <Card>
          <h2 className="flex items-center gap-2 text-sm font-bold text-[#1F1620]">
            <HelpCircle className="h-4 w-4 text-[#5B2146]" />
            Quick Getting Started
          </h2>
          <ul className="mt-3 space-y-2 text-xs text-[#4A3542]">
            <li>1. Fill out your profile in <Link href="/business" className="font-semibold text-[#5B2146] underline">My Business</Link>.</li>
            <li>2. Add products or services in <Link href="/sell" className="font-semibold text-[#5B2146] underline">Sell</Link>.</li>
            <li>3. Share promos using <Link href="/whatsapp" className="font-semibold text-[#5B2146] underline">WhatsApp Studio</Link>.</li>
            <li>4. Track sales &amp; expenses in <Link href="/accounting" className="font-semibold text-[#5B2146] underline">Excel &amp; Tally</Link>.</li>
          </ul>
        </Card>

        <Card>
          <h2 className="text-sm font-bold text-[#1F1620]">Community &amp; Feedback Form</h2>
          <p className="mt-2 text-xs text-[#6B5662]">
            Need help setting up your business or want to request a new feature? Submit your
            feedback via our official Google Form.
          </p>
          <a
            href={GOOGLE_FORM_URL}
            target="_blank"
            rel="noreferrer"
            className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-[#5B2146] px-4 py-2 text-xs font-semibold text-white"
          >
            Open Support Form <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </Card>
      </div>
    </StudioShell>
  );
}
