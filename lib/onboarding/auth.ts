import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

export async function requireAuth(nextPath: string) {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect(`/login?next=${encodeURIComponent(nextPath)}`);
  }

  return { supabase, user };
}

export async function redirectIfOnboarded() {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return;

  const { data: profile } = await supabase
    .from("user_domain_profiles")
    .select("domains(slug)")
    .eq("user_id", user.id)
    .order("created_at", { ascending: true })
    .limit(1)
    .maybeSingle();

  const domain = profile?.domains as { slug: string } | null | undefined;
  if (domain?.slug) {
    redirect(`/practice/${domain.slug}`);
  }
}
