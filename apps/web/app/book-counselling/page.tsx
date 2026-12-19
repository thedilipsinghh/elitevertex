import { Metadata } from "next";
import { ContactContent } from "@/components/contact/ContactContent";
import { JsonLd } from "@/components/seo/JsonLd";
import { BRAND_NAME, buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: `Book Free Counselling | ${BRAND_NAME}`,
  description:
    "Schedule a free skill evaluation and academic counselling session with EliteVertex mentors in Mairwa and Siwan, Bihar to choose the right course.",
  path: "/book-counselling",
});

export default function BookCounsellingPage() {
  return (
    <>
      <JsonLd
        id="schema-breadcrumb-counselling"
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Book Free Counselling", path: "/book-counselling" },
        ])}
      />
      <ContactContent mode="counselling" />
    </>
  );
}
