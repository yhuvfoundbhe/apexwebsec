import type { Metadata } from "next";
import BlogPageClient from "@/components/blog/BlogPageClient";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Security Blog & Insights",
  description:
    "Read expert articles on cybersecurity, DDoS defense, threat intelligence, security assessments, and recovery strategies from ApexWebSec.",
  path: "/blog",
  keywords: ["cybersecurity blog", "threat intelligence", "security articles"],
});

export default function BlogPage() {
  return <BlogPageClient />;
}
