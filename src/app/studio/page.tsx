'use client';

import Link from 'next/link';
import {
  Store,
  Tag,
  ShoppingBag,
  MessageCircle,
  FileSpreadsheet,
  Landmark,
  Bot,
  CheckCircle2,
  Circle,
  ArrowRight,
  TrendingUp,
  Package,
} from 'lucide-react';
import StudioShell from '@/components/StudioShell';
import { Card, EmptyState, PageHeader, StatCard, StatusBadge } from '@/components/ui/primitives';
import { useStudio } from '@/context/StudioContext';
import { UI_TEXT } from '@/lib/translations';

export default function StudioOverviewPage() {
  const {
    language,
    business,
    profileCompletion,
    myListings,
    orders,
    ledger,
    contentDrafts,
  } = useStudio();

  const t = UI_TEXT[language].dashboard;
  const totalIncome = ledger.reduce((s, r) => s + Number(r.incomeAmount || 0), 0);
  const totalExpense = ledger.reduce((s, r) => s + Number(r.expenseAmount || 0), 0);
  const netProfit = totalIncome - totalExpense;

  const isNewBusiness = !business.businessName.trim();

  const onboardingSteps = [
    {
      done: Boolean(business.businessName.trim()),
      label: 'Complete your Business Profile',
      href: '/business',
    },
    {
      done: myListings.length > 0,
      label: 'Add your first product or service',
      href: '/sell',
    },
    {
      done: Boolean(business.whatsappNumber.trim()),
      label: 'Connect WhatsApp & Instagram',
      href: '/whatsapp',
    },
    {
      done: contentDrafts.length > 0,
      label: 'Create your first promotional content',
      href: '/content',
    },
    {
      done: ledger.length > 0,
      label: 'Record your first sale or expense in Excel & Tally',
      href: '/accounting',
    },
  ];

  return (
    <StudioShell>
      <PageHeader
        title={business.ownerName ? `${t.welcome.replace('!', '')}, ${business.ownerName}` : t.welcome}
        description={t.subtitle}
        breadcrumbs={[{ label: 'Studio', href: '/studio' }, { label: 'Overview' }]}
        actions={
          <>
            <Link
              href={isNewBusiness ? '/business' : '/sell'}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#5B2146] px-4 py-2 text-xs font-semibold text-white hover:bg-[#431633]"
            >
              <Tag className="h-3.5 w-3.5" />
              {isNewBusiness ? 'Complete Business Profile' : 'Add Product'}
            </Link>
            <Link
              href="/whatsapp"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#E8DDD5] bg-white px-4 py-2 text-xs font-semibold text-[#1F1620] hover:bg-[#FAF7F2]"
            >
              <MessageCircle className="h-3.5 w-3.5 text-[#4F7762]" />
              WhatsApp Promo
            </Link>
          </>
        }
      />

      <div className="space-y-6">
        {/* Profile Completion & Real KPIs (only shown when real data exists) */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            label="Profile Completion"
            value={`${profileCompletion}%`}
            hint={business.businessName || 'Set up your business name'}
            icon={Store}
          />
          <StatCard
            label="Active Listings"
            value={String(myListings.filter((l) => l.status === 'published').length)}
            hint={`${myListings.length} total products & services`}
            icon={Package}
          />
          <StatCard
            label="Recorded Orders"
            value={String(orders.length)}
            hint={orders.length === 0 ? 'Share store link to receive orders' : 'Manage in Orders'}
            icon={ShoppingBag}
          />
          <StatCard
            label={ledger.length > 0 ? 'Recorded Net Estimate' : 'Ledger Entries'}
            value={ledger.length > 0 ? `₹${netProfit.toLocaleString('en-IN')}` : '0'}
            hint={ledger.length > 0 ? `Income ₹${totalIncome} − Exp ₹${totalExpense}` : 'Add entries in Excel & Tally'}
            icon={TrendingUp}
          />
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Guided Onboarding Checklist OR Real Activity */}
          <Card className="lg:col-span-2">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-[#1F1620]">{t.onboardingTitle}</h2>
              <StatusBadge variant="plum">
                {onboardingSteps.filter((s) => s.done).length}/{onboardingSteps.length} Done
              </StatusBadge>
            </div>
            <div className="mt-4 space-y-2">
              {onboardingSteps.map((step) => (
                <Link
                  key={step.label}
                  href={step.href}
                  className="flex items-center justify-between rounded-lg border border-[#E8DDD5] bg-[#FAF7F2]/60 px-3.5 py-2.5 text-xs font-medium transition hover:bg-[#FAF7F2]"
                >
                  <span className="flex items-center gap-2.5">
                    {step.done ? (
                      <CheckCircle2 className="h-4 w-4 text-[#4F7762]" />
                    ) : (
                      <Circle className="h-4 w-4 text-[#D96B43]" />
                    )}
                    <span className={step.done ? 'line-through text-[#7D6673]' : 'text-[#1F1620]'}>
                      {step.label}
                    </span>
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#7D6673]" />
                </Link>
              ))}
            </div>

            <div className="mt-6 border-t border-[#E8DDD5] pt-4">
              <div className="mb-3 flex items-center justify-between">
                <h3 className="text-sm font-bold text-[#1F1620]">Recent Orders</h3>
                <Link href="/orders" className="text-xs font-semibold text-[#5B2146] hover:underline">
                  View all →
                </Link>
              </div>
              {orders.length === 0 ? (
                <EmptyState
                  icon={ShoppingBag}
                  title="No orders yet"
                  description="Publish your products in Sell and share your store link on WhatsApp to start receiving orders."
                  action={
                    <Link
                      href="/sell"
                      className="rounded-lg bg-[#5B2146] px-4 py-2 text-xs font-semibold text-white"
                    >
                      Add Your First Product
                    </Link>
                  }
                />
              ) : (
                <div className="space-y-2">
                  {orders.slice(0, 3).map((ord) => (
                    <div
                      key={ord.id}
                      className="flex items-center justify-between rounded-lg bg-[#FAF7F2] px-3 py-2 text-xs"
                    >
                      <span className="font-semibold text-[#1F1620]">
                        {ord.orderNumber} • {ord.buyerName}
                      </span>
                      <StatusBadge variant="coral">
                        ₹{ord.totalAmount} • {ord.status}
                      </StatusBadge>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </Card>

          {/* Right Column: AI Recommendations, Free Tools & Schemes */}
          <div className="space-y-4">
            <Card>
              <div className="flex items-center gap-2">
                <Bot className="h-4 w-4 text-[#5B2146]" />
                <h3 className="text-sm font-bold text-[#1F1620]">AI Assistant</h3>
              </div>
              <p className="mt-1.5 text-xs text-[#6B5662]">
                Ask for product pricing help, Marathi/Hindi captions, or inventory tips.
              </p>
              <Link
                href="/ai-assistant"
                className="mt-3 inline-flex rounded-lg bg-[#5B2146] px-3.5 py-2 text-xs font-semibold text-white"
              >
                Open AI Assistant
              </Link>
            </Card>

            <Card>
              <div className="flex items-center gap-2">
                <FileSpreadsheet className="h-4 w-4 text-[#4F7762]" />
                <h3 className="text-sm font-bold text-[#1F1620]">Excel &amp; Tally</h3>
              </div>
              <p className="mt-1.5 text-xs text-[#6B5662]">
                Import CSV/XLSX spreadsheets or export clean Tally-compatible vouchers.
              </p>
              <Link
                href="/accounting"
                className="mt-3 inline-flex rounded-lg border border-[#E8DDD5] bg-[#FAF7F2] px-3.5 py-2 text-xs font-semibold text-[#1F1620]"
              >
                Open Accounting
              </Link>
            </Card>

            <Card>
              <div className="flex items-center gap-2">
                <Landmark className="h-4 w-4 text-[#D96B43]" />
                <h3 className="text-sm font-bold text-[#1F1620]">Government Schemes</h3>
              </div>
              <p className="mt-1.5 text-xs text-[#6B5662]">
                Explore PM MUDRA, Udyam Registration, PMEGP, MAVIM, and DAY-NRLM.
              </p>
              <Link
                href="/schemes"
                className="mt-3 inline-flex rounded-lg border border-[#E8DDD5] bg-[#FAF7F2] px-3.5 py-2 text-xs font-semibold text-[#1F1620]"
              >
                Browse Schemes
              </Link>
            </Card>
          </div>
        </div>
      </div>
    </StudioShell>
  );
}
