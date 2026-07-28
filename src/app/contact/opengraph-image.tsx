import { ImageResponse } from "next/og";
import { profile } from "@/content/profile";
import { OgCard } from "../_og/card";
import { getOgFonts } from "../_og/fonts";
import { OG_SIZE } from "../_og/theme";

export const alt = `Contact — ${profile.name}`;
export const size = OG_SIZE;
export const contentType = "image/png";

export default async function Image() {
  const fonts = await getOgFonts();

  return new ImageResponse(
    (
      <OgCard
        eyebrow="05 — Contact"
        lines={["Let's talk about", "what you're building."]}
        subheading={profile.availability.label}
        metaRows={[
          { label: "Location", value: profile.location },
          { label: "Email", value: profile.email },
        ]}
      />
    ),
    { ...size, fonts },
  );
}
