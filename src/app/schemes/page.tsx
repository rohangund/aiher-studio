'use client';

import { useState } from 'react';
import { Landmark, Search, Bookmark, ExternalLink, AlertTriangle, CheckCircle2 } from 'lucide-react';
import StudioShell from '@/components/StudioShell';
import { useStudio } from '@/context/StudioContext';

interface SchemeEntry {
  id: string;
  name: string;
  type: 'Loan' | 'Subsidy' | 'Registration' | 'SHG Support' | 'Marketplace';
  purpose: string;
  beneficiaries: string;
  eligibility: string;
  documents: string;
  steps: string;
  url: string;
  lastVerified: string;
}

const SCHEMES: SchemeEntry[] = [
  {
    id: 'mudra',
    name: 'Pradhan Mantri MUDRA Yojana (PMMY)',
    type: 'Loan',
    purpose: 'Collateral-free micro-business loans (Shishu, Kishor, Tarun) for non-farm enterprises.',
    beneficiaries: 'Women micro-entrepreneurs, home-based food units, tailors, small shops.',
    eligibility: 'Indian citizen with a viable non-farm business plan (verify current bank norms).',
    documents: 'Aadhaar, PAN, Business Plan, Bank Statement / Excel Hisob records.',
    steps: 'Prepare your Excel sales ledger -> Apply via JanSamarth portal or nearest bank.',
    url: 'https://www.mudra.org.in/',
    lastVerified: 'Nov 2026 (Official Portal)',
  },
  {
    id: 'udyam',
    name: 'Udyam Registration (MSME)',
    type: 'Registration',
    purpose: 'Free official Government of India MSME registration certificate.',
    beneficiaries: 'Micro, Small & Medium Enterprises (including home-based businesses).',
    eligibility: 'Valid Aadhaar & PAN linked mobile number.',
    documents: 'Aadhaar, PAN, Bank Account details.',
    steps: 'Visit udyamregistration.gov.in -> Free online Aadhaar OTP verification.',
    url: 'https://udyamregistration.gov.in/',
    lastVerified: 'Nov 2026 (Official Portal)',
  },
  {
    id: 'pmegp',
    name: 'PMEGP (Prime Minister Employment Generation Programme)',
    type: 'Subsidy',
    purpose: 'Credit-linked subsidy for setting up new micro-enterprises in manufacturing/services.',
    beneficiaries: 'Women entrepreneurs (often eligible for higher subsidy categories; verify current rates).',
    eligibility: 'Age 18+, new unit (not existing), educational criteria apply for larger projects.',
    documents: 'Aadhaar, PAN, Project Report, Caste/Special Category Certificate if applicable.',
    steps: 'Apply online on KVIC PMEGP e-portal -> District Task Force review.',
    url: 'https://www.kviconline.gov.in/pmegpeportal/',
    lastVerified: 'Nov 2026 (Official Portal)',
  },
  {
    id: 'mavim',
    name: 'MAVIM (Mahila Arthik Vikas Mahamandal)',
    type: 'SHG Support',
    purpose: 'Maharashtra state women SHG formation, training, and bank credit linkage.',
    beneficiaries: 'Women Self-Help Groups (Bachat Gats) in Maharashtra.',
    eligibility: 'Active women SHG member in Maharashtra.',
    documents: 'SHG resolution, Member IDs, Group Savings Ledger.',
    steps: 'Contact district MAVIM office / Community Managed Resource Centre (CMRC).',
    url: 'https://www.mavimindia.org/',
    lastVerified: 'Nov 2026 (Official Portal)',
  },
  {
    id: 'day-nrlm',
    name: 'DAY-NRLM (Aajeevika)',
    type: 'SHG Support',
    purpose: 'National Rural Livelihood Mission support, revolving fund & interest subvention.',
    beneficiaries: 'Rural women Self-Help Groups.',
    eligibility: 'Rural household women participating in NRLM SHGs.',
    documents: 'SHG passbook, Aadhaar, group records.',
    steps: 'Connect with local Gram Panchayat / Block Mission Management Unit.',
    url: 'https://aajeevika.gov.in/',
    lastVerified: 'Nov 2026 (Official Portal)',
  },
  {
    id: 'gem',
    name: 'GeM Portal (Government e-Marketplace)',
    type: 'Marketplace',
    purpose: 'Sell SHG & women-owned products directly to government departments.',
    beneficiaries: 'Registered businesses, artisans, and SHGs.',
    eligibility: 'Seller registration with bank & identity verification.',
    documents: 'PAN, Bank Account, Udyam / SHG details.',
    steps: 'Register as Seller on gem.gov.in -> List products.',
    url: 'https://gem.gov.in/',
    lastVerified: 'Nov 2026 (Official Portal)',
  },
];

const GOOGLE_FORM_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSfhvNWJcW8I_mcRa0IEJzxxEK6s5KmoS7ud_gsmL6QuE-i5FA/viewform';

export default function SchemesPage() {
  const { savedSchemes, toggleSavedScheme } = useStudio();
  const [query, setQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState<string>('All');

  const filtered = SCHEMES.filter((s) => {
    const matchType = typeFilter === 'All' || s.type === typeFilter;
    const q = query.toLowerCase();
    const matchQ =
      !q ||
      s.name.toLowerCase().includes(q) ||
      s.purpose.toLowerCase().includes(q) ||
      s.beneficiaries.toLowerCase().includes(q);
    return matchType && matchQ;
  });

  return (
    <StudioShell>
      <div className="space-y-6">
        {/* Verification Warning */}
        <div className="flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50/70 p-4 text-xs text-amber-950">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
          <div>
            <strong>Verification Notice:</strong> Scheme rules, subsidy percentages, and loan limits
            change periodically. AIHer Studio does not guarantee eligibility — always verify final
            criteria on the linked official government portal before applying.
          </div>
        </div>

        {/* Community Registration Banner */}
        <section className="rounded-2xl bg-gradient-to-r from-[#5B2146] to-[#D96B43] p-5 text-white shadow-xs">
          <h2 className="text-base font-extrabold">
            EmpowerHER Community &amp; Microsoft/LinkedIn Certificates
          </h2>
          <p className="mt-1 text-xs text-white/90">
            Women entrepreneurs, SHGs, and Arts/Commerce/Humanities students &amp; faculty can
            register needs &amp; feedback via the official form.
          </p>
          <a
            href={GOOGLE_FORM_URL}
            target="_blank"
            rel="noreferrer"
            className="mt-3 inline-flex items-center gap-1.5 rounded-xl bg-white px-4 py-2 text-xs font-extrabold text-[#5B2146]"
          >
            Open Registration Google Form <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </section>

        {/* Search & Type Filter */}
        <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-[#EADFD7] bg-white p-4 shadow-xs">
          <div className="relative min-w-[220px] flex-1">
            <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-[#7D6673]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search MUDRA, Udyam, MAVIM, PMEGP..."
              className="w-full rounded-xl border border-[#EADFD7] bg-[#FAF7F2] py-2 pl-9 pr-3 text-sm"
            />
          </div>
          <div className="flex flex-wrap gap-1.5">
            {['All', 'Loan', 'Subsidy', 'Registration', 'SHG Support', 'Marketplace'].map((tp) => (
              <button
                key={tp}
                type="button"
                onClick={() => setTypeFilter(tp)}
                className={`rounded-xl px-3 py-1.5 text-xs font-bold ${
                  typeFilter === tp ? 'bg-[#5B2146] text-white' : 'bg-[#FAF7F2] text-[#4A3542]'
                }`}
              >
                {tp}
              </button>
            ))}
          </div>
        </div>

        {/* Schemes Grid */}
        <div className="grid gap-4 md:grid-cols-2">
          {filtered.map((s) => {
            const isSaved = savedSchemes.includes(s.id);
            return (
              <div
                key={s.id}
                className="flex flex-col justify-between rounded-2xl border border-[#EADFD7] bg-white p-5 shadow-xs"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="rounded-full bg-[#FAF7F2] px-2.5 py-0.5 text-[10px] font-bold uppercase text-[#5B2146]">
                        {s.type}
                      </span>
                      <h3 className="mt-1.5 flex items-center gap-1.5 text-base font-extrabold text-[#2A1A24]">
                        <Landmark className="h-4 w-4 text-[#D96B43]" />
                        {s.name}
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleSavedScheme(s.id)}
                      className={`rounded-lg p-1.5 ${
                        isSaved ? 'bg-[#5B2146] text-white' : 'bg-[#FAF7F2] text-[#7D6673]'
                      }`}
                      title="Save scheme"
                    >
                      <Bookmark className="h-4 w-4" />
                    </button>
                  </div>

                  <p className="mt-2 text-xs text-[#4A3542]">{s.purpose}</p>
                  <div className="mt-3 space-y-1 text-[11px] text-[#4A3542]">
                    <p>
                      <strong>Beneficiaries:</strong> {s.beneficiaries}
                    </p>
                    <p>
                      <strong>Eligibility:</strong> {s.eligibility}
                    </p>
                    <p>
                      <strong>Documents:</strong> {s.documents}
                    </p>
                    <p>
                      <strong>Steps:</strong> {s.steps}
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-[#EADFD7] pt-3 text-[11px]">
                  <span className="inline-flex items-center gap-1 text-[#4F7762]">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    {s.lastVerified}
                  </span>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 font-bold text-[#5B2146] hover:underline"
                  >
                    Official Website <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </StudioShell>
  );
}
