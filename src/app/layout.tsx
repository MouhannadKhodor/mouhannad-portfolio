import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";

import { site } from "@/content/site";
import { profile } from "@/content/profile";
import { ThemeProvider } from "@/components/shell/theme";
import { SiteHeader } from "@/components/shell/site-header";
import { SiteFooter } from "@/components/shell/site-footer";
import { SmoothScroll } from "@/components/motion/smooth-scroll";
import { RouteTransition } from "@/components/motion/route-transition";
import { PersonAndWebsiteJsonLd } from "@/components/json-ld";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

/** Editorial display face — used only for italic emphasis. See docs/DESIGN.md. */
const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["italic", "normal"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.title,
    template: site.titleTemplate,
  },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: profile.name, url: site.url }],
  creator: profile.name,
  keywords: [
    "Technical Lead",
    "Senior Full-Stack Engineer",
    "Next.js",
    "React",
    "Node.js",
    "TypeScript",
    "Enterprise Web Architecture",
    "Beirut",
    profile.name,
  ],
  openGraph: {
    type: "website",
    locale: site.locale,
    url: site.url,
    siteName: site.name,
    title: site.title,
    description: site.description,
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: site.themeColorLight },
    { media: "(prefers-color-scheme: dark)", color: site.themeColorDark },
  ],
  colorScheme: "dark light",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable} antialiased`}
    >
      <body className="flex min-h-dvh flex-col">
        <ThemeProvider>
          <PersonAndWebsiteJsonLd />
          <SmoothScroll />
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-(--radius-card) focus:bg-signal focus:px-4 focus:py-2 focus:font-mono focus:text-label focus:uppercase focus:tracking-[0.14em] focus:text-signal-ink"
          >
            Skip to content
          </a>
          <SiteHeader />
          {/* `tabIndex={-1}` so the skip link actually MOVES FOCUS here rather
              than only scrolling. Browsers vary: some set a sequential-focus
              starting point on a non-focusable fragment target, some do nothing
              at all — which leaves a screen-reader user still parked in the
              header after "skipping". Making the target focusable removes the
              ambiguity. -1 keeps it out of the normal tab sequence. */}
          <main id="main" tabIndex={-1} className="flex-1 outline-none">
            {/* Only `children` is wrapped. The header, footer, skip link and
                SmoothScroll stay outside so they are never snapshotted into
                the page exchange — see globals.css for the chrome carve-outs. */}
            <RouteTransition>{children}</RouteTransition>
          </main>
          <SiteFooter />
        </ThemeProvider>
      </body>
    </html>
  );
}
