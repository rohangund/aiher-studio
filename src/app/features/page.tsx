import Link from 'next/link';
import PublicLayout from '@/components/PublicLayout';
import { Store, Tag, ShoppingBag, MessageCircle, FileSpreadsheet, Bot, Landmark, GraduationCap } from 'lucide-react';

const MODULES = [
  { icon: Store, title: 'My Business', desc: 'Editable digital profile, hours, payment methods, delivery options, and social links.' },
  { icon: Tag, title: 'Sell Products & Services', desc: 'Product Info with food ingredients, shelf life, stock, variants, and order management.' },
  { icon: ShoppingBag, title: 'Buy Marketplace', desc: 'Discover & buy homemade masala, Diwali faral, handicrafts, and services from women founders.' },
  { icon: MessageCircle, title: 'WhatsApp & Social Studio', desc: 'Click-to-chat order links, festival templates, and Instagram/Facebook caption workflows.' },
  { icon: FileSpreadsheet, title: 'Excel & Tally Accounting', desc: 'Import CSV/XLSX with validation, track actual profit, and export Tally-compatible vouchers.' },
  { icon: Bot, title: 'AI Assistant & Tools', desc: 'Contextual business co-pilot in Marathi, Hindi, and English plus curated ₹0 tools.' },
  { icon: Landmark, title: 'Government Schemes', desc: 'Searchable directory for PM MUDRA, Udyam, PMEGP, MAVIM, DAY-NRLM, and GeM.' },
  { icon: GraduationCap, title: 'Expertise & Learning', desc: 'Step-by-step guides on pricing, phone photography, WhatsApp Business, and bookkeeping.' },
];

export default function FeaturesPage() {
  return (
    <PublicLayout>
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="max-w-2xl">
          <h1 className="text-3xl font-extrabold text-[#1F1620]">Platform Features</h1>
          <p className="mt-2 text-sm text-[#5C4754]">
            Every module in AIHer Studio is designed to be simple for first-time entrepreneurs and
            practical for growing businesses.
          </p>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {MODULES.map((m) => {
            const Icon = m.icon;
            return (
              <div key={m.title} className="rounded-xl border border-[#E8DDD5] bg-white p-5">
                <Icon className="h-5 w-5 text-[#5B2146]" />
                <h2 className="mt-3 text-sm font-bold text-[#1F1620]">{m.title}</h2>
                <p className="mt-1.5 text-xs leading-relaxed text-[#6B5662]">{m.desc}</p>
              </div>
            );
          })}
        </div>

        <div className="mt-10">
          <Link
            href="/studio"
            className="inline-flex rounded-xl bg-[#5B2146] px-6 py-3 text-sm font-semibold text-white"
          >
            Explore the Studio
          </Link>
        </div>
      </section>
    </PublicLayout>
  );
}
