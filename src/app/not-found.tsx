import type { Metadata } from "next";
import { Reveal, RevealLines } from "@/components/motion/reveal";
import { StatusLed } from "@/components/ui/status-led";
import { ActionLink } from "@/components/ui/action";

export const metadata: Metadata = {
  title: "Not Found",
  description: "This page isn't on record.",
  robots: { index: false, follow: false },
};

/**
 * The 404. Same instrument-panel language as every other page — a mono
 * numeral standing in for the "spec sheet" metadata row, a real sentence
 * (not the framework default), and the two links a lost visitor actually
 * needs.
 */
export default function NotFound() {
  return (
    <section
      className="relative overflow-clip pt-16 pb-24 md:pt-20 md:pb-36"
      aria-label="Page not found"
    >
      <div className="shell relative pb-16 pt-12 md:pb-24 md:pt-20">
        <Reveal className="mb-12 flex flex-wrap items-center justify-between gap-4 border-b border-rule pb-4 md:mb-16">
          <p className="meta">Error</p>
          <StatusLed label="Off the record" tone="amber" />
        </Reveal>

        <div className="grid gap-x-8 gap-y-10 md:grid-cols-12">
          <div className="md:col-span-8">
            <p
              aria-hidden
              className="font-mono text-mega leading-none tracking-[-0.03em] text-ink-faint [font-feature-settings:'ss01']"
            >
              404
            </p>

            <RevealLines
              as="h1"
              className="mt-4 text-h1 font-medium text-ink [font-feature-settings:'ss01']"
              lines={["This page isn't", "on record."]}
            />

            <Reveal delay={0.2}>
              <p className="mt-6 max-w-prose text-lead text-ink-muted">
                Whatever you were looking for either moved or was never
                indexed. Start back at the index, or go straight to the work.
              </p>
            </Reveal>

            <Reveal
              delay={0.28}
              className="mt-10 flex flex-wrap items-center gap-3"
            >
              <ActionLink href="/" variant="signal" size="lg" arrow>
                Back to index
              </ActionLink>
              <ActionLink href="/work" variant="outline" size="lg">
                See the work
              </ActionLink>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
