import { ImageResponse } from "next/og";
import { profile } from "@/content/profile";
import { yearsOfExperience } from "@/content/experience";
import { OgCard } from "./_og/card";
import { getOgFonts } from "./_og/fonts";
import { OG_SIZE } from "./_og/theme";

export const alt = `${profile.name} — ${profile.role}`;
export const size = OG_SIZE;
export const contentType = "image/png";

export default async function Image() {
  const fonts = await getOgFonts();
  const years = yearsOfExperience();

  return new ImageResponse(
    (
      <OgCard
        eyebrow="00 — Index"
        lines={["Enterprise", "systems, legible", "by design."]}
        accent="legible"
        subheading={profile.bio.micro}
        metaRows={[
          { label: "Role", value: profile.shortRole },
          { label: "Location", value: profile.locationShort },
          { label: "Experience", value: `${years}+ yrs` },
        ]}
      />
    ),
    { ...size, fonts },
  );
}
