import Link from "next/link";
import type { Metadata } from "next";
import { BRAND_NAME } from "@/lib/seo";

export const metadata: Metadata = {
  title: `Page Not Found | ${BRAND_NAME}`,
  description: `The requested page could not be found on ${BRAND_NAME}.`,
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <section className="w-full bg-surface text-on-surface py-20 sm:py-28">
      <div className="max-w-2xl mx-auto px-6 text-center flex flex-col items-center gap-5">
        <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-secondary/10 border border-secondary/20 text-secondary font-label-md text-xs font-bold uppercase tracking-widest">
          404 • Page Not Found
        </span>
        <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-primary tracking-tight">
          We couldn&apos;t find that page.
        </h1>
        <p className="text-on-surface-variant text-base leading-relaxed max-w-lg">
          The page you are looking for may have moved or been removed. Explore {BRAND_NAME}&apos;s main sections below.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            href="/"
            className="inline-flex items-center justify-center bg-secondary hover:bg-on-secondary-container text-on-secondary font-label-md text-xs font-bold uppercase tracking-wider px-6 py-3 rounded-lg transition-colors shadow-sm"
          >
            Back to Home
          </Link>
          <Link
            href="/courses"
            className="inline-flex items-center justify-center bg-surface-container hover:bg-surface-container-high text-on-surface font-label-md text-xs font-bold uppercase tracking-wider px-6 py-3 rounded-lg border border-outline-variant transition-colors"
          >
            Professional Courses
          </Link>
          <Link
            href="/about"
            className="inline-flex items-center justify-center bg-surface-container hover:bg-surface-container-high text-on-surface font-label-md text-xs font-bold uppercase tracking-wider px-6 py-3 rounded-lg border border-outline-variant transition-colors"
          >
            About {BRAND_NAME}
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center bg-surface-container hover:bg-surface-container-high text-on-surface font-label-md text-xs font-bold uppercase tracking-wider px-6 py-3 rounded-lg border border-outline-variant transition-colors"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </section>
  );
}

