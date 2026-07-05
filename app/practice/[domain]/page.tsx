import { PracticeSession } from "@/components/practice/PracticeSession";
import { requireAuth } from "@/lib/onboarding/auth";
import { createClient } from "@/lib/supabase/server";
import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";

interface PracticePageProps {
  params: { domain: string };
}

export async function generateMetadata({
  params,
}: PracticePageProps): Promise<Metadata> {
  const supabase = createClient();
  const { data: domain } = await supabase
    .from("domains")
    .select("name")
    .eq("slug", params.domain)
    .maybeSingle();

  return {
    title: domain
      ? `${domain.name} — Practice — Preflight`
      : "Practice — Preflight",
  };
}

export default async function PracticePage({ params }: PracticePageProps) {
  const { user } = await requireAuth(`/practice/${params.domain}`);

  const supabase = createClient();

  const { data: domain } = await supabase
    .from("domains")
    .select("id, slug, name, description")
    .eq("slug", params.domain)
    .maybeSingle();

  if (!domain) {
    notFound();
  }

  const { data: profile } = await supabase
    .from("user_domain_profiles")
    .select("self_rated_level")
    .eq("user_id", user.id)
    .eq("domain_id", domain.id)
    .maybeSingle();

  if (!profile) {
    redirect(`/onboarding/domain?domain=${encodeURIComponent(domain.slug)}`);
  }

  return (
    <PracticeSession domainSlug={domain.slug} domainName={domain.name} />
  );
}
