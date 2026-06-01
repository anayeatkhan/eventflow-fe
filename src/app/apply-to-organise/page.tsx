import Link from "next/link";

import ApplyToOrganiseForm from "@/features/organiser-application/components/ApplyToOrganiseForm";

export const metadata = {
  title: "EventFlow | Apply to organise",
};

export default function ApplyToOrganisePage() {
  return (
    <div className="min-h-screen bg-[#FAF9F6]">
      {/* ── Fixed header / navbar ─────────────────── */}
      <header className="fixed top-0 right-0 left-0 z-50 bg-white/90 backdrop-blur-sm border-b border-neutral-100">
        <div className="flex h-16 items-center justify-between px-6 md:px-12">
          {/* Left — Logo */}
          <Link href={"/"}>
            <span className="text-lg font-bold tracking-tight text-neutral-900">
              Event Flow
              <span className="ml-0.5 inline-block h-1.5 w-1.5 rounded-full bg-amber-500 align-text-top" />
            </span>
          </Link>

          {/* Right — Help text */}
          <span className="text-sm text-neutral-500">
            Need help?{" "}
            <a
              href="mailto:support@eventflow.co"
              className="font-semibold text-neutral-900 underline-offset-2 hover:underline"
            >
              contact us
            </a>
          </span>
        </div>
      </header>

      {/* ── Page content ──────────────────────────── */}
      <main className="mx-auto max-w-[640px] px-4 pt-32 pb-24">
        <ApplyToOrganiseForm />
      </main>
    </div>
  );
}
