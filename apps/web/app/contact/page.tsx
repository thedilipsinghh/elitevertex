import { Metadata } from "next";
import { ContactContent } from "@/components/contact/ContactContent";
import { JsonLd } from "@/components/seo/JsonLd";
import { BRAND_NAME, buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: `Contact ${BRAND_NAME} | Mairwa, Siwan, Bihar`,
  description:
    "Connect with EliteVertex at Apex Tower, Ghuthani More, Mairwa or our Shastri Nagar Registry Kachari centre in Siwan for admissions, batch timings, and counselling.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <JsonLd
        id="schema-breadcrumb-contact"
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ])}
      />
      <ContactContent />
    </>
  );
}
