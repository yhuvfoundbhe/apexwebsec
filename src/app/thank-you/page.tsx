import type { Metadata } from "next";
import { SITE } from "@/lib/constants";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Thank You",
  description: "Your ApexWebSec service request has been received successfully.",
  path: "/thank-you",
  noIndex: true,
});

export { default } from "./ThankYouClient";
