import PublicLayout from '@/components/PublicLayout';

export default function AboutPage() {
  return (
    <PublicLayout>
      <section className="mx-auto max-w-4xl px-4 py-14 sm:px-6">
        <h1 className="text-3xl font-extrabold text-[#1F1620]">About AIHer Studio</h1>
        <p className="mt-4 text-sm leading-relaxed text-[#4A3542]">
          AIHer Studio (EmpowerHER AI Studio) bridges the grassroots digital divide for women
          entrepreneurs across all strata — from Self-Help Group (SHG) members and home-based
          masala, pickle, and Diwali faral makers to tailors, artisans, tutors, and established
          business owners.
        </p>
        <div className="mt-8 grid gap-5 sm:grid-cols-3">
          <div className="rounded-xl border border-[#E8DDD5] bg-white p-5">
            <h2 className="text-sm font-bold text-[#5B2146]">No Age Restriction</h2>
            <p className="mt-1.5 text-xs text-[#6B5662]">
              Designed for women of every age, education level, and business size.
            </p>
          </div>
          <div className="rounded-xl border border-[#E8DDD5] bg-white p-5">
            <h2 className="text-sm font-bold text-[#5B2146]">Vernacular First</h2>
            <p className="mt-1.5 text-xs text-[#6B5662]">
              Full support for Marathi (मराठी), Hindi (हिंदी), and English.
            </p>
          </div>
          <div className="rounded-xl border border-[#E8DDD5] bg-white p-5">
            <h2 className="text-sm font-bold text-[#5B2146]">Free-First Architecture</h2>
            <p className="mt-1.5 text-xs text-[#6B5662]">
              Built on accessible, zero-cost tools so financial barriers never hold anyone back.
            </p>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
