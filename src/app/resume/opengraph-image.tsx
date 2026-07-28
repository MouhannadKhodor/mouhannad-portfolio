import { ImageResponse } from "next/og";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";
import { yearsOfExperience } from "@/content/experience";
import { OgCard } from "../_og/card";
import { getOgFonts } from "../_og/fonts";
import { OG_SIZE } from "../_og/theme";

export const alt = `${profile.name} — Résumé`;
export const size = OG_SIZE;
export const contentType = "image/png";

export default async function Image() {
  const fonts = await getOgFonts();
  const years = yearsOfExperience();

  return new ImageResponse(
    (
      <OgCard
        eyebrow="04 — Résumé"
        lines={[profile.name]}
        subheading={profile.role}
        metaRows={[
          { label: "Experience", value: `${years}+ yrs` },
          { label: "Projects", value: String(projects.length) },
          { label: "Location", value: profile.locationShort },
        ]}
      />
    ),
    { ...size, fonts },
  );
}
