import { ImageResponse } from "next/og";
import { capabilities } from "@/content/skills";
import { pad } from "@/lib/utils";
import {
  buildEvidenceMap,
  countUniqueEvidence,
} from "@/components/sections/capability-evidence";
import { OgCard } from "../_og/card";
import { getOgFonts } from "../_og/fonts";
import { OG_SIZE } from "../_og/theme";

export const alt = "Services — capability, with proof";
export const size = OG_SIZE;
export const contentType = "image/png";

export default async function Image() {
  const fonts = await getOgFonts();
  const { map: evidenceMap } = buildEvidenceMap();
  const recordCount = countUniqueEvidence(evidenceMap);

  return new ImageResponse(
    (
      <OgCard
        eyebrow="03 — Services"
        lines={["Capability,", "with proof."]}
        subheading="Four things I'm brought in to lead inside a product team — each backed by where it actually shipped."
        metaRows={[
          { label: "Capabilities", value: pad(capabilities.length) },
          { label: "Evidence", value: `${pad(recordCount)} roles & systems` },
        ]}
      />
    ),
    { ...size, fonts },
  );
}
