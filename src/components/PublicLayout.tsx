'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Sparkles, Globe, Menu, X } from 'lucide-react';
import { useStudio } from '@/context/StudioContext';
import { LANGUAGE_LABELS } from '@/lib/translations';
import { Language } from '@/lib/types';

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  const { language, setLanguage } = useStudio();
  const [mobileMenu, setMobileMenu] = useState(false);

  return (
    <div className="flex min-h-screen flex-col bg-[#FAF7F2] text-[#1F1620]">
      <header className="sticky top-0 z-40 border-b border-[#E8DDD5] bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#5B2146] text-white">
              <Sparkles className="h-4 w-4" />
            </div>
            <div>
              <span className="text-base font-bold tracking-tight text-[#1F1620]">
                AIHer Studio
              </span>
              <span className="ml-2 hidden rounded-md bg-[#FAF7F2] px-2 py-0.5 text-[10px] font-semibold text-[#5B2146] sm:inline-block">
                Women Entrepreneurs
              </span>
            </div>
          </Link>

          <nav className="hidden items-center gap-6 text-sm font-medium text-[#4A3542] md:flex">
            <Link href="/features" className="hover:text-[#5B2146]">
              Features
            </Link>
            <Link href="/about" className="hover:text-[#5B2146]">
              About
            </Link>
            <Link href="/pricing" className="hover:text-[#5B2146]">
              Pricing
            </Link>
            <Link href="/contact" className="hover:text-[#5B2146]">
              Contact
            </Link>
          </nav>

          <div className="flex items-center gap-2">
            <div className="hidden items-center rounded-lg border border-[#E8DDD5] bg-[#FAF7F2] p-0.5 sm:flex">
              <Globe className="ml-1.5 mr-1 h-3.5 w-3.5 text-[#6B5662]" />
              {(['mr', 'hi', 'en'] as Language[]).map((lang) => (
                <button
                  key={lang}
                  type="button"
                  onClick={() => setLanguage(lang)}
                  className={`rounded-md px-2 py-1 text-[11px] font-semibold ${
                    language === lang ? 'bg-[#5B2146] text-white' : 'text-[#4A3542]'
                  }`}
                >
                  {LANGUAGE_LABELS[lang]}
                </button>
              ))}
            </div>

            <Link
              href="/login"
              className="hidden rounded-lg border border-[#E8DDD5] bg-white px-3.5 py-2 text-xs font-semibold text-[#1F1620] hover:bg-[#FAF7F2] sm:inline-flex"
            >
              Login
            </Link>
            <Link
              href="/studio"
              className="rounded-lg bg-[#5B2146] px-4 py-2 text-xs font-semibold text-white shadow-xs hover:bg-[#431633]"
            >
              Open Studio
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenu((v) => !v)}
              className="rounded-lg border border-[#E8DDD5] p-2 text-[#5B2146] md:hidden"
              aria-label="Toggle menu"
            >
              {mobileMenu ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {mobileMenu && (
          <div className="border-t border-[#E8DDD5] bg-white px-4 py-3 md:hidden">
            <div className="flex flex-col space-y-2 text-sm font-medium">
              <Link href="/features" onClick={() => setMobileMenu(false)}>
                Features
              </Link>
              <Link href="/about" onClick={() => setMobileMenu(false)}>
                About
              </Link>
              <Link href="/pricing" onClick={() => setMobileMenu(false)}>
                Pricing
              </Link>
              <Link href="/contact" onClick={() => setMobileMenu(false)}>
                Contact
              </Link>
              <Link href="/login" onClick={() => setMobileMenu(false)}>
                Login
              </Link>
            </div>
          </div>
        )}
      </header>

      <main className="flex-1">{children}</main>

      <footer className="border-t border-[#E8DDD5] bg-white">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2 font-bold text-[#5B2146]">
              <Sparkles className="h-4 w-4" />
              <span>AIHer Studio</span>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-[#6B5662]">
              Multilingual digital business studio for women entrepreneurs — from home-based food
              makers and artisans to growing retail businesses.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#1F1620]">Platform</h4>
            <ul className="mt-3 space-y-2 text-xs text-[#6B5662]">
              <li><Link href="/studio" className="hover:text-[#5B2146]">Studio Overview</Link></li>
              <li><Link href="/sell" className="hover:text-[#5B2146]">Sell Products</Link></li>
              <li><Link href="/buy" className="hover:text-[#5B2146]">Buy Marketplace</Link></li>
              <li><Link href="/accounting" className="hover:text-[#5B2146]">Excel &amp; Tally</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#1F1620]">Company</h4>
            <ul className="mt-3 space-y-2 text-xs text-[#6B5662]">
              <li><Link href="/features" className="hover:text-[#5B2146]">Features</Link></li>
              <li><Link href="/about" className="hover:text-[#5B2146]">About</Link></li>
              <li><Link href="/pricing" className="hover:text-[#5B2146]">Pricing (Free-First)</Link></li>
              <li><Link href="/contact" className="hover:text-[#5B2146]">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#1F1620]">Languages</h4>
            <p className="mt-3 text-xs text-[#6B5662]">
              Available in English, हिंदी (Hindi), and मराठी (Marathi).
            </p>
            <div className="mt-3 flex gap-2">
              <Link
                href="/register"
                className="rounded-lg bg-[#5B2146] px-3 py-1.5 text-xs font-semibold text-white"
              >
                Start Free
              </Link>
            </div>
          </div>
        </div>
        <div className="border-t border-[#E8DDD5] py-4 text-center text-xs text-[#7D6673]">
          © 2026 AIHer Studio. Built for Women Entrepreneurs Across All Strata.
        </div>
      </footer>
    </div>
  );
}
