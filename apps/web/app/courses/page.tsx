import { Metadata } from "next";
import { CoursesContent } from "@/components/courses/CoursesContent";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  BRAND_NAME,
  PublicCourseItem,
  buildBreadcrumbJsonLd,
  buildCoursesItemListJsonLd,
  buildPageMetadata,
  fetchPublicApi,
} from "@/lib/seo";

export const revalidate = 300;

export const metadata: Metadata = buildPageMetadata({
  title: `Professional Courses | ${BRAND_NAME}`,
  description:
    "Explore professional spoken English, public speaking, interview skills, business communication, and personality development courses at EliteVertex in Mairwa, Siwan, Bihar.",
  path: "/courses",
});

export default async function CoursesPage() {
  const courses = await fetchPublicApi<PublicCourseItem[]>("/courses", 300);
  const courseList = Array.isArray(courses) ? courses : [];

  return (
    <>
      <JsonLd
        id="schema-breadcrumb-courses"
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Courses", path: "/courses" },
        ])}
      />
      {courseList.length > 0 && (
        <JsonLd id="schema-courses" data={buildCoursesItemListJsonLd(courseList)} />
      )}
      <CoursesContent />
    </>
  );
}
