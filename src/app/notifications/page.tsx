'use client';

import Link from 'next/link';
import { Bell, CheckCircle2, AlertTriangle, Info, ArrowRight } from 'lucide-react';
import StudioShell from '@/components/StudioShell';
import { useStudio } from '@/context/StudioContext';

export default function NotificationsPage() {
  const { notifications, markNotificationRead } = useStudio();

  return (
    <StudioShell>
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <Bell className="h-5 w-5 text-[#5B2146]" />
          <h2 className="text-base font-extrabold text-[#2A1A24]">
            Notifications &amp; Action Alerts ({notifications.length})
          </h2>
        </div>

        <div className="space-y-3">
          {notifications.map((n) => (
            <div
              key={n.id}
              className={`flex flex-wrap items-center justify-between gap-3 rounded-2xl border p-4 shadow-xs ${
                n.read
                  ? 'border-[#EADFD7] bg-white/70 opacity-75'
                  : 'border-[#5B2146]/20 bg-white'
              }`}
            >
              <div className="flex items-start gap-3">
                {n.type === 'alert' ? (
                  <AlertTriangle className="mt-0.5 h-4 w-4 text-[#D96B43]" />
                ) : (
                  <Info className="mt-0.5 h-4 w-4 text-[#5B2146]" />
                )}
                <div>
                  <p className="text-sm font-extrabold text-[#2A1A24]">{n.title}</p>
                  <p className="text-xs text-[#4A3542]">{n.message}</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Link
                  href={n.href}
                  className="inline-flex items-center gap-1 rounded-xl bg-[#FAF7F2] px-3 py-1.5 text-xs font-bold text-[#5B2146]"
                >
                  Open <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                {!n.read && (
                  <button
                    type="button"
                    onClick={() => markNotificationRead(n.id)}
                    className="inline-flex items-center gap-1 rounded-xl bg-[#4F7762] px-3 py-1.5 text-xs font-bold text-white"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Mark Read
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </StudioShell>
  );
}
