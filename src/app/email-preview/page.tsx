import type { Metadata } from "next";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Email Template Preview",
  description: "Preview ApexWebSec HTML email templates.",
  path: "/email-preview",
  noIndex: true,
});

export { default } from "./EmailPreviewClient";
