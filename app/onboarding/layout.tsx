import { redirectIfOnboarded, requireAuth } from "@/lib/onboarding/auth";

export default async function OnboardingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  await requireAuth("/onboarding/domain");
  await redirectIfOnboarded();

  return (
    <div className="mx-auto w-full max-w-wide px-[var(--page-padding-x)] py-12 lg:py-16">
      {children}
    </div>
  );
}
