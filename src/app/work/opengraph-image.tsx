import { ImageResponse } from "next/og";
import { projects, projectDomains } from "@/content/projects";
import { pad } from "@/lib/utils";
import { OgCard } from "../_og/card";
import { getOgFonts } from "../_og/fonts";
import { OG_SIZE } from "../_og/theme";

export const alt = "Work — the case-study ledger";
export const size = OG_SIZE;
export const contentType = "image/png";

export default async function Image() {
  const fonts = await getOgFonts();

  return new ImageResponse(
    (
      <OgCard
        eyebrow="01 — Work"
        lines={["The ledger,", "complete."]}
        subheading="Property, education, logistics and healthcare. Filter by domain, or read the full record."
        metaRows={[
          { label: "Systems", value: pad(projects.length) },
          { label: "Domains", value: pad(projectDomains.length) },
        ]}
      />
    ),
    { ...size, fonts },
  );
}
