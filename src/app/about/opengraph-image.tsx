import { ImageResponse } from "next/og";
import { profile } from "@/content/profile";
import { OgCard } from "../_og/card";
import { getOgFonts } from "../_og/fonts";
import { OG_SIZE } from "../_og/theme";

export const alt = `About — ${profile.name}`;
export const size = OG_SIZE;
export const contentType = "image/png";

export default async function Image() {
  const fonts = await getOgFonts();

  return new ImageResponse(
    (
      <OgCard
        eyebrow="02 — About"
        lines={["The long", "version."]}
        subheading={profile.headline}
        metaRows={[
          { label: "Role", value: profile.role },
          { label: "Location", value: profile.location },
          { label: "Availability", value: profile.availability.short },
        ]}
      />
    ),
    { ...size, fonts },
  );
}
