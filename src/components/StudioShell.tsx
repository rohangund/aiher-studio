'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Store,
  Tag,
  ShoppingBag,
  ClipboardList,
  Megaphone,
  PenTool,
  Share2,
  MessageCircle,
  Bot,
  Wrench,
  FileSpreadsheet,
  GraduationCap,
  Landmark,
  Settings,
  HelpCircle,
  Bell,
  Menu,
  X,
  ChevronLeft,
  ChevronRight,
  Globe,
  Sparkles,
  Search,
  ShoppingCart,
} from 'lucide-react';
import { useStudio } from '@/context/StudioContext';
import { LANGUAGE_LABELS, UI_TEXT } from '@/lib/translations';
import { Language } from '@/lib/types';
import { cn } from '@/lib/utils';

interface SidebarGroup {
  group: string;
  items: Array<{
    href: string;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
  }>;
}

export default function StudioShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { language, setLanguage, cart, notifications, userEmail } = useStudio();
  const t = UI_TEXT[language];

  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [globalSearch, setGlobalSearch] = useState('');

  const unreadCount = notifications.filter((n) => !n.read).length;
  const cartCount = cart.reduce((s, c) => s + c.quantity, 0);

  const sidebarGroups: SidebarGroup[] = [
    {
      group: 'WORKSPACE',
      items: [
        { href: '/studio', label: t.nav.home, icon: LayoutDashboard },
        { href: '/business', label: t.nav.business, icon: Store },
      ],
    },
    {
      group: 'COMMERCE',
      items: [
        { href: '/sell', label: t.nav.sell, icon: Tag },
        { href: '/buy', label: t.nav.buy, icon: ShoppingBag },
        { href: '/orders', label: 'Orders', icon: ClipboardList },
      ],
    },
    {
      group: 'MARKETING',
      items: [
        { href: '/advertise', label: t.nav.advertise, icon: Megaphone },
        { href: '/content', label: t.nav.content, icon: PenTool },
        { href: '/social', label: t.nav.social, icon: Share2 },
        { href: '/whatsapp', label: t.nav.whatsapp, icon: MessageCircle },
      ],
    },
    {
      group: 'BUSINESS TOOLS',
      items: [
        { href: '/ai-assistant', label: 'AI Assistant', icon: Bot },
        { href: '/ai-tools', label: t.nav.aiTools, icon: Wrench },
        { href: '/accounting', label: t.nav.accounting, icon: FileSpreadsheet },
        { href: '/learn', label: t.nav.learn, icon: GraduationCap },
        { href: '/schemes', label: t.nav.schemes, icon: Landmark },
      ],
    },
    {
      group: 'ACCOUNT',
      items: [
        { href: '/settings', label: t.nav.settings, icon: Settings },
        { href: '/help', label: 'Help & Support', icon: HelpCircle },
      ],
    },
  ];

  const renderNavContent = (isMobile = false) => (
    <div className="flex-1 space-y-5 overflow-y-auto px-3 py-4">
      {sidebarGroups.map((grp) => (
        <div key={grp.group}>
          {(!collapsed || isMobile) && (
            <p className="mb-1.5 px-2.5 text-[10px] font-bold tracking-wider text-[#8C7582]">
              {grp.group}
            </p>
          )}
          <div className="space-y-0.5">
            {grp.items.map((item) => {
              const Icon = item.icon;
              const active =
                item.href === '/studio' ? pathname === '/studio' : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => isMobile && setMobileOpen(false)}
                  title={collapsed && !isMobile ? item.label : undefined}
                  className={cn(
                    'flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-[13px] font-medium transition',
                    active
                      ? 'bg-[#5B2146] text-white shadow-xs'
                      : 'text-[#3D2B36] hover:bg-[#FAF7F2] hover:text-[#5B2146]'
                  )}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  {(!collapsed || isMobile) && <span className="truncate">{item.label}</span>}
                </Link>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <div className="flex min-h-screen bg-[#FAF7F2] text-[#1F1620]">
      {/* Desktop Sidebar */}
      <aside
        className={cn(
          'hidden border-r border-[#E8DDD5] bg-white transition-all duration-200 lg:flex lg:flex-col',
          collapsed ? 'w-[70px]' : 'w-64'
        )}
      >
        <div className="flex h-14 items-center justify-between border-b border-[#E8DDD5] px-3.5">
          {!collapsed && (
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#5B2146] text-white">
                <Sparkles className="h-4 w-4" />
              </div>
              <span className="text-sm font-bold tracking-tight text-[#1F1620]">
                {t.appTitle}
              </span>
            </Link>
          )}
          <button
            type="button"
            onClick={() => setCollapsed((c) => !c)}
            className="rounded-lg p-1.5 text-[#6B5662] hover:bg-[#FAF7F2]"
            aria-label="Toggle sidebar"
          >
            {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
          </button>
        </div>

        {renderNavContent(false)}
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/40 lg:hidden"
          onClick={() => setMobileOpen(false)}
        >
          <aside
            className="flex h-full w-72 flex-col bg-white shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex h-14 items-center justify-between border-b border-[#E8DDD5] px-4">
              <Link href="/" className="flex items-center gap-2 font-bold text-[#5B2146]">
                <Sparkles className="h-4 w-4" />
                <span>{t.appTitle}</span>
              </Link>
              <button type="button" onClick={() => setMobileOpen(false)} className="p-1">
                <X className="h-5 w-5 text-[#6B5662]" />
              </button>
            </div>
            {renderNavContent(true)}
          </aside>
        </div>
      )}

      {/* Main Column */}
      <div className="flex min-w-0 flex-1 flex-col pb-16 lg:pb-0">
        {/* Top Application Header */}
        <header className="sticky top-0 z-30 flex h-14 items-center justify-between gap-3 border-b border-[#E8DDD5] bg-white/95 px-4 backdrop-blur sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="rounded-lg border border-[#E8DDD5] p-1.5 text-[#5B2146] lg:hidden"
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>

            <div className="relative hidden sm:block sm:w-64 md:w-80">
              <Search className="pointer-events-none absolute left-3 top-2.5 h-3.5 w-3.5 text-[#8C7582]" />
              <input
                type="text"
                value={globalSearch}
                onChange={(e) => setGlobalSearch(e.target.value)}
                placeholder="Search products, tools, schemes..."
                className="w-full rounded-lg border border-[#E8DDD5] bg-[#FAF7F2] py-1.5 pl-8 pr-3 text-xs focus:border-[#5B2146] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Language Switcher */}
            <div className="flex items-center rounded-lg border border-[#E8DDD5] bg-[#FAF7F2] p-0.5">
              <Globe className="ml-1.5 mr-1 hidden h-3.5 w-3.5 text-[#6B5662] sm:block" />
              {(['mr', 'hi', 'en'] as Language[]).map((lang) => (
                <button
                  key={lang}
                  type="button"
                  onClick={() => setLanguage(lang)}
                  className={cn(
                    'rounded-md px-2 py-1 text-[11px] font-semibold transition',
                    language === lang ? 'bg-[#5B2146] text-white' : 'text-[#4A3542] hover:text-[#1F1620]'
                  )}
                >
                  {LANGUAGE_LABELS[lang]}
                </button>
              ))}
            </div>

            <Link
              href="/buy"
              className="relative rounded-lg border border-[#E8DDD5] p-1.5 text-[#4A3542] hover:bg-[#FAF7F2]"
              title="Cart"
            >
              <ShoppingCart className="h-4 w-4" />
              {cartCount > 0 && (
                <span className="absolute -right-1 -top-1 rounded-full bg-[#D96B43] px-1 text-[10px] font-bold text-white">
                  {cartCount}
                </span>
              )}
            </Link>

            <Link
              href="/notifications"
              className="relative rounded-lg border border-[#E8DDD5] p-1.5 text-[#4A3542] hover:bg-[#FAF7F2]"
              title="Notifications"
            >
              <Bell className="h-4 w-4" />
              {unreadCount > 0 && (
                <span className="absolute -right-1 -top-1 rounded-full bg-[#D96B43] px-1 text-[10px] font-bold text-white">
                  {unreadCount}
                </span>
              )}
            </Link>

            <Link
              href="/help"
              className="hidden rounded-lg border border-[#E8DDD5] p-1.5 text-[#4A3542] hover:bg-[#FAF7F2] sm:inline-flex"
              title="Help & Support"
            >
              <HelpCircle className="h-4 w-4" />
            </Link>

            <Link
              href="/settings"
              className="hidden items-center gap-1.5 rounded-lg bg-[#FAF7F2] px-2.5 py-1.5 text-xs font-semibold text-[#5B2146] hover:bg-[#F3ECE6] sm:inline-flex"
            >
              <span>{userEmail ? userEmail.split('@')[0] : 'Studio Account'}</span>
            </Link>
          </div>
        </header>

        <main className="mx-auto w-full max-w-6xl flex-1 p-4 sm:p-6">{children}</main>
      </div>

      {/* Mobile Bottom Nav */}
      <nav className="fixed bottom-0 left-0 right-0 z-40 grid grid-cols-5 border-t border-[#E8DDD5] bg-white/95 py-1.5 backdrop-blur lg:hidden">
        {[
          { href: '/studio', label: 'Overview', icon: LayoutDashboard },
          { href: '/sell', label: 'Sell', icon: Tag },
          { href: '/buy', label: 'Buy', icon: ShoppingBag },
          { href: '/whatsapp', label: 'WhatsApp', icon: MessageCircle },
          { href: '/accounting', label: 'Accounts', icon: FileSpreadsheet },
        ].map((item) => {
          const Icon = item.icon;
          const active =
            item.href === '/studio' ? pathname === '/studio' : pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'flex flex-col items-center gap-0.5 py-1 text-[10px] font-semibold',
                active ? 'text-[#5B2146]' : 'text-[#6B5662]'
              )}
            >
              <Icon className="h-4 w-4" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
