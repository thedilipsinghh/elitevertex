import { Metadata } from "next";
import { AboutContent } from "@/components/about/AboutContent";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  BRAND_NAME,
  PublicMentorItem,
  buildBreadcrumbJsonLd,
  buildMentorsJsonLd,
  buildPageMetadata,
  fetchPublicApi,
} from "@/lib/seo";

export const revalidate = 300;

export const metadata: Metadata = buildPageMetadata({
  title: `About ${BRAND_NAME} | Professional Education Platform in Siwan`,
  description:
    "Discover EliteVertex's mission, practical teaching methodology, and experienced mentors in Mairwa, Siwan, Bihar helping students build lasting career skills.",
  path: "/about",
});

export default async function AboutPage() {
  const mentors = await fetchPublicApi<PublicMentorItem[]>("/mentors", 300);
  const mentorList = Array.isArray(mentors) ? mentors : [];

  return (
    <>
      <JsonLd
        id="schema-breadcrumb-about"
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ])}
      />
      {mentorList.length > 0 && (
        <JsonLd id="schema-mentors" data={buildMentorsJsonLd(mentorList)} />
      )}
      <AboutContent />
    </>
  );
}
