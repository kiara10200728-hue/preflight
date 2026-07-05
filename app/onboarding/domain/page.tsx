import { DomainStepClient } from "@/components/onboarding/DomainStepClient";
import { createClient } from "@/lib/supabase/server";
import type { Metadata } from "next";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Pick a domain — Preflight",
};

export default async function OnboardingDomainPage() {
  const supabase = createClient();
  const { data: domains, error } = await supabase
    .from("domains")
    .select("id, slug, name, description")
    .order("name");

  if (error || !domains?.length) {
    return (
      <p className="font-body text-body text-error" role="alert">
        Could not load domains. Check your Supabase connection and run the
        migration if you have not already.
      </p>
    );
  }

  return (
    <Suspense fallback={null}>
      <DomainStepClient domains={domains} />
    </Suspense>
  );
}
