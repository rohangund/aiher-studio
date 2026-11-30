'use client';

import Link from 'next/link';
import PublicLayout from '@/components/PublicLayout';

export default function RegisterPage() {
  return (
    <PublicLayout>
      <section className="mx-auto max-w-md px-4 py-16">
        <div className="rounded-2xl border border-[#E8DDD5] bg-white p-6 shadow-xs">
          <h1 className="text-xl font-bold text-[#1F1620]">Start Your Business on AIHer Studio</h1>
          <p className="mt-2 text-xs leading-relaxed text-[#6B5662]">
            No upfront cost and no coding required. Set up your business profile, add your first
            product, or explore the marketplace right away.
          </p>
          <div className="mt-6 space-y-2.5">
            <Link
              href="/studio"
              className="block w-full rounded-xl bg-[#5B2146] py-2.5 text-center text-xs font-semibold text-white"
            >
              Enter Studio &amp; Start Onboarding
            </Link>
            <Link
              href="/login"
              className="block w-full rounded-xl border border-[#E8DDD5] bg-[#FAF7F2] py-2.5 text-center text-xs font-semibold text-[#1F1620]"
            >
              Sign In with Email (Supabase)
            </Link>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
