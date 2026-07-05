import { LevelStepClient } from "@/components/onboarding/LevelStepClient";
import { getStatementsForDomain } from "@/lib/onboarding/statements";
import { createClient } from "@/lib/supabase/server";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Calibrate your level — Preflight",
};

interface LevelPageProps {
  searchParams: { domain?: string; statement?: string };
}

export default async function OnboardingLevelPage({
  searchParams,
}: LevelPageProps) {
  const domainSlug = searchParams.domain;

  if (!domainSlug) {
    redirect("/onboarding/domain");
  }

  const statements = getStatementsForDomain(domainSlug);
  if (statements.length === 0) {
    redirect("/onboarding/domain");
  }

  const supabase = createClient();
  const { data: domain, error } = await supabase
    .from("domains")
    .select("id, slug, name, description")
    .eq("slug", domainSlug)
    .maybeSingle();

  if (error || !domain) {
    redirect("/onboarding/domain");
  }

  return (
    <Suspense fallback={null}>
      <LevelStepClient domain={domain} />
    </Suspense>
  );
}
