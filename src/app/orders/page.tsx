'use client';

import Link from 'next/link';
import { ClipboardList, ShoppingBag } from 'lucide-react';
import StudioShell from '@/components/StudioShell';
import { Card, EmptyState, PageHeader, StatusBadge } from '@/components/ui/primitives';
import { useStudio } from '@/context/StudioContext';
import { OrderRecord } from '@/lib/types';

export default function OrdersPage() {
  const { orders, updateOrderStatus } = useStudio();

  return (
    <StudioShell>
      <PageHeader
        title="Orders Management"
        description="Track incoming customer orders and your marketplace purchases."
        breadcrumbs={[{ label: 'Studio', href: '/studio' }, { label: 'Orders' }]}
      />

      {orders.length === 0 ? (
        <EmptyState
          icon={ClipboardList}
          title="No orders recorded yet"
          description="Orders placed in the Buy Marketplace or via your storefront will appear here."
          action={
            <Link
              href="/buy"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#5B2146] px-4 py-2 text-xs font-semibold text-white"
            >
              <ShoppingBag className="h-3.5 w-3.5" />
              Browse Marketplace
            </Link>
          }
        />
      ) : (
        <div className="space-y-3">
          {orders.map((ord) => (
            <Card key={ord.id} className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-[#1F1620]">{ord.orderNumber}</span>
                  <StatusBadge variant="plum">{ord.status}</StatusBadge>
                </div>
                <p className="mt-1 text-xs text-[#6B5662]">
                  Buyer: <strong>{ord.buyerName}</strong> ({ord.buyerPhone})
                </p>
                <p className="mt-0.5 text-xs text-[#4A3542]">
                  {ord.items.map((i) => `${i.title} × ${i.quantity}`).join(', ')} •{' '}
                  <strong>₹{ord.totalAmount.toLocaleString('en-IN')}</strong>
                </p>
              </div>

              <select
                value={ord.status}
                onChange={(e) =>
                  updateOrderStatus(ord.id, e.target.value as OrderRecord['status'])
                }
                className="rounded-lg border border-[#E8DDD5] bg-[#FAF7F2] px-3 py-1.5 text-xs font-semibold text-[#5B2146]"
              >
                <option value="pending">Pending</option>
                <option value="confirmed">Confirmed</option>
                <option value="shipped">Shipped</option>
                <option value="completed">Completed</option>
                <option value="cancelled">Cancelled</option>
              </select>
            </Card>
          ))}
        </div>
      )}
    </StudioShell>
  );
}
