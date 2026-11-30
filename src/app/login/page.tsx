'use client';

import { useState } from 'react';
import Link from 'next/link';
import PublicLayout from '@/components/PublicLayout';
import { useStudio } from '@/context/StudioContext';

export default function LoginPage() {
  const { signInWithOtp, isSupabaseReady } = useStudio();
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await signInWithOtp(email.trim());
    setStatus(res.message);
  };

  return (
    <PublicLayout>
      <section className="mx-auto max-w-md px-4 py-16">
        <div className="rounded-2xl border border-[#E8DDD5] bg-white p-6 shadow-xs">
          <h1 className="text-xl font-bold text-[#1F1620]">Sign in to AIHer Studio</h1>
          <p className="mt-1 text-xs text-[#6B5662]">
            {isSupabaseReady
              ? 'Enter your email to receive a passwordless Magic Link.'
              : 'Demo mode is active — you can enter the Studio directly without an account.'}
          </p>

          <form onSubmit={handleSubmit} className="mt-5 space-y-3">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full rounded-xl border border-[#E8DDD5] px-3 py-2.5 text-sm"
            />
            <button
              type="submit"
              className="w-full rounded-xl bg-[#5B2146] py-2.5 text-xs font-semibold text-white"
            >
              Send Magic Link
            </button>
          </form>

          {status && <p className="mt-3 text-xs font-medium text-[#5B2146]">{status}</p>}

          <div className="mt-5 border-t border-[#E8DDD5] pt-4 text-center text-xs text-[#6B5662]">
            Or{' '}
            <Link href="/studio" className="font-semibold text-[#5B2146] hover:underline">
              continue directly to the Studio
            </Link>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
