import Link from "next/link";
import { navigation, site } from "@/content/site";
import { profile, socials } from "@/content/profile";
import { StatusLed } from "@/components/ui/status-led";
import { ActionLink } from "@/components/ui/action";
import { LocalClock } from "./local-clock";

export function SiteFooter() {
  return (
    <footer
      className="relative mt-32 border-t border-rule md:mt-48"
      data-print-hide
    >
      <div className="shell py-16 md:py-24">
        {/* The closing call — the largest type on the page after the hero. */}
        <div className="mb-16 md:mb-24">
          <p className="meta mb-6">Next step</p>
          <Link
            href="/contact"
            className="group inline-block text-mega font-medium tracking-[-0.05em] text-ink transition-colors hover:text-signal"
          >
            Let&rsquo;s talk
            <span
              aria-hidden
              className="ml-3 inline-block transition-transform group-hover:translate-x-3"
            >
              &rarr;
            </span>
          </Link>
        </div>

        <div className="grid gap-12 border-t border-rule pt-12 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-4">
            <p className="meta mb-4">Availability</p>
            <StatusLed label={profile.availability.short} className="mb-4" />
            <p className="max-w-xs text-body-sm text-ink-muted">
              {profile.availability.label}. Based in {profile.location}.
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="meta mb-4">Index</p>
            <ul className="space-y-2">
              {navigation.map((item) => (
                <li key={item.href} className="flex items-baseline gap-3">
                  <span aria-hidden className="meta w-5 shrink-0">
                    {item.index}
                  </span>
                  <ActionLink href={item.href} variant="bare" arrow={false}>
                    {item.label}
                  </ActionLink>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="meta mb-4">Elsewhere</p>
            <ul className="space-y-2">
              {socials.map((s) => (
                <li key={s.label}>
                  <ActionLink href={s.href} variant="bare">
                    {s.label}
                  </ActionLink>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <p className="meta mb-4">Local time</p>
            <LocalClock />
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-rule pt-6 md:flex-row md:items-center md:justify-between">
          <p className="meta">
            &copy; {new Date().getFullYear()} {profile.name}
          </p>
          <p className="meta">
            Built with Next.js &middot; {site.url.replace(/^https?:\/\//, "")}
          </p>
        </div>
      </div>
    </footer>
  );
}
