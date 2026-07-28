import type { Metadata } from "next";
import { Toaster } from "sonner";
import { profile, socials } from "@/content/profile";
import { navigation, site } from "@/content/site";
import { Reveal, RevealLines } from "@/components/motion/reveal";
import { Section, Accent } from "@/components/ui/section";
import { StatusLed } from "@/components/ui/status-led";
import { ActionLink } from "@/components/ui/action";
import { ContactForm } from "@/components/sections/contact-form";

const contactTitle = "Contact";
const contactDescription = `Reach ${profile.name} directly, or send a message about a Technical Lead or Senior Full-Stack role.`;

export const metadata: Metadata = {
  title: contactTitle,
  description: contactDescription,
  alternates: { canonical: "/contact" },
  // A child's openGraph/twitter object replaces the root's wholesale — see
  // src/app/work/page.tsx — so siteName/locale are repeated, not lost.
  openGraph: {
    type: "website",
    locale: site.locale,
    url: "/contact",
    siteName: site.name,
    title: contactTitle,
    description: contactDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: contactTitle,
    description: contactDescription,
  },
};

export default function ContactPage() {
  const contactNav = navigation.find((item) => item.href === "/contact");

  return (
    <>
      {/* --- Hero ------------------------------------------------------------ */}
      <section
        className="relative overflow-clip pt-16 md:pt-20"
        aria-label="Contact introduction"
      >
        <div className="shell relative pb-16 pt-12 md:pb-24 md:pt-20">
          <Reveal className="mb-12 flex flex-wrap items-center justify-between gap-4 border-b border-rule pb-4 md:mb-16">
            <p className="meta">{contactNav?.index ?? "05"} — Contact</p>
            <StatusLed label={profile.availability.short} />
          </Reveal>

          <div className="grid gap-x-8 gap-y-10 md:grid-cols-12">
            <RevealLines
              as="h1"
              className="text-h1 font-medium text-ink [font-feature-settings:'ss01'] md:col-span-8"
              lines={["Let's talk about", "what you're building."]}
            />

            <aside className="flex flex-col gap-8 md:col-span-4 md:col-start-9 md:pt-3">
              <Reveal delay={0.24}>
                <p className="meta mb-2">Based in</p>
                <p className="text-body-sm text-ink">{profile.location}</p>
              </Reveal>
              <Reveal delay={0.28}>
                <p className="meta mb-2">Availability</p>
                <p className="text-body-sm text-ink">
                  {profile.availability.label}
                </p>
              </Reveal>
            </aside>
          </div>

          <Reveal delay={0.2} className="mt-14 md:mt-20">
            <p className="max-w-prose text-lead text-ink-muted">
              Use the form for the details, or skip straight to a{" "}
              <Accent>direct channel</Accent> in the margin — either way
              reaches the same inbox.
            </p>
          </Reveal>
        </div>
      </section>

      {/* --- Form + direct channels -------------------------------------------- */}
      <Section
        id="form"
        label="Send a message"
        className="pb-24 pt-24 md:pb-36 md:pt-36"
      >
        <div className="grid gap-x-8 gap-y-14 md:grid-cols-12">
          <div className="md:col-span-7">
            <ContactForm />
          </div>

          <aside className="md:col-span-4 md:col-start-9">
            <p className="meta mb-4">Direct channels</p>
            <p className="mb-6 max-w-xs text-body-sm text-ink-muted">
              Some people would rather not use a form — any of these reach me
              just as fast.
            </p>
            <ul className="space-y-4 border-t border-rule pt-6">
              {socials.map((s) => (
                <li
                  key={s.label}
                  className="flex flex-col gap-1 border-b border-rule pb-4 last:border-b-0 last:pb-0"
                >
                  <span className="meta">{s.label}</span>
                  <ActionLink href={s.href} variant="bare">
                    {s.handle}
                  </ActionLink>
                </li>
              ))}
            </ul>

            <div className="mt-10 border-t border-rule pt-6">
              <p className="meta mb-2">Résumé</p>
              <p className="mb-3 max-w-xs text-body-sm text-ink-muted">
                Prefer the full record first?
              </p>
              <ActionLink href="/resume" variant="outline" arrow>
                Read the résumé
              </ActionLink>
            </div>
          </aside>
        </div>
      </Section>

      {/*
        Mounted here (not in the shared layout, which this route may not
        edit): sonner's own Toaster is already a Client Component, so a
        Server Component page can render it directly. `unstyled` strips
        sonner's default theme entirely so every visual comes from our own
        tokens, not sonner's palette.
      */}
      <Toaster
        position="bottom-right"
        toastOptions={{
          unstyled: true,
          classNames: {
            toast:
              "flex w-full items-start gap-3 rounded-(--radius-card) border bg-paper-raised px-4 py-3 font-sans text-body-sm text-ink",
            title: "text-ink font-medium",
            description: "mt-0.5 text-ink-muted",
            actionButton:
              "font-mono text-mono-xs uppercase tracking-[0.08em] text-signal",
            closeButton: "text-ink-faint",
            success: "border-signal",
            error: "border-amber",
          },
        }}
      />
    </>
  );
}
