import type { Metadata } from "next";
import { Suspense } from "react";
import PageHero from "@/components/ui/PageHero";
import RequestServiceForm from "@/components/forms/RequestServiceForm";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Request Security Service",
  description:
    "Submit a service request to ApexWebSec. Get expert cybersecurity consulting, incident response, and protection services for your business.",
  path: "/request-service",
});

function FormWrapper({ defaultPackage }: { defaultPackage?: string }) {
  return <RequestServiceForm defaultPackage={defaultPackage} />;
}

export default async function RequestServicePage({
  searchParams,
}: {
  searchParams: Promise<{ package?: string }>;
}) {
  const params = await searchParams;
  const defaultPackage = params.package || "";

  return (
    <>
      <PageHero
        badge="Get Started"
        title="Request Security Service"
        subtitle="Complete the form below and our security specialists will review your request and contact you within 24 hours."
        showNetwork={false}
      />

      <section className="section-padding pt-0">
        <div className="container-custom max-w-3xl">
          <div className="glass rounded-2xl p-6 md:p-10">
            <Suspense fallback={<div className="text-muted text-center py-8">Loading form...</div>}>
              <FormWrapper defaultPackage={defaultPackage} />
            </Suspense>
          </div>
        </div>
      </section>
    </>
  );
}
