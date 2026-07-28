import { ImageResponse } from "next/og";
import { getProject, projects } from "@/content/projects";
import { pad } from "@/lib/utils";
import { OgCard } from "../../_og/card";
import { getOgFonts } from "../../_og/fonts";
import { OG_SIZE } from "../../_og/theme";

export const alt = "Case study — project name, domain and year";
export const size = OG_SIZE;
export const contentType = "image/png";

export async function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  const fonts = await getOgFonts();

  if (!project) {
    return new ImageResponse(
      (
        <OgCard eyebrow="Work" lines={["Case study", "not found."]} />
      ),
      { ...size, fonts },
    );
  }

  return new ImageResponse(
    (
      <OgCard
        eyebrow={`${project.index} — Work`}
        lines={[project.name]}
        subheading={project.tagline}
        metaRows={[
          { label: "Domain", value: project.domain },
          { label: "Year", value: project.year },
          { label: "Index", value: `${project.index} / ${pad(projects.length)}` },
        ]}
      />
    ),
    { ...size, fonts },
  );
}
