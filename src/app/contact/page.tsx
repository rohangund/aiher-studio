import PublicLayout from '@/components/PublicLayout';
import { ExternalLink } from 'lucide-react';

const GOOGLE_FORM_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSfhvNWJcW8I_mcRa0IEJzxxEK6s5KmoS7ud_gsmL6QuE-i5FA/viewform';

export default function ContactPage() {
  return (
    <PublicLayout>
      <section className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
        <h1 className="text-3xl font-extrabold text-[#1F1620]">Contact &amp; Community Form</h1>
        <p className="mt-2 text-sm text-[#5C4754]">
          Women entrepreneurs, SHGs, and Arts, Commerce &amp; Humanities students and faculty can
          submit needs, feedback, or partnership inquiries via our official registration form.
        </p>

        <div className="mt-6 rounded-2xl border border-[#E8DDD5] bg-white p-6">
          <h2 className="text-base font-bold text-[#1F1620]">Official Registration &amp; Needs Form</h2>
          <p className="mt-1 text-xs text-[#6B5662]">
            Share how AIHer Studio can help your business grow online.
          </p>
          <a
            href={GOOGLE_FORM_URL}
            target="_blank"
            rel="noreferrer"
            className="mt-4 inline-flex items-center gap-2 rounded-xl bg-[#5B2146] px-5 py-2.5 text-xs font-semibold text-white"
          >
            Open Google Form <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </section>
    </PublicLayout>
  );
}
