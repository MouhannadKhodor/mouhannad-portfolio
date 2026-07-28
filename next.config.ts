import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    /**
     * Enables React's <ViewTransition> for App Router navigations, used by
     * src/components/motion/route-transition.tsx.
     *
     * This is an UNSTABLE flag and the component it unlocks only exists in the
     * canary React that Next bundles — the top-level react@19.2.4 in
     * package.json does not export it, despite the types saying otherwise.
     * Keep the Next version pinned (it already is) and re-verify route
     * transitions in a browser after any Next upgrade.
     */
    viewTransition: true,
  },
};

export default nextConfig;
