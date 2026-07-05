import { SignupForm } from "@/components/auth/SignupForm";
import type { Metadata } from "next";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Create account — Preflight",
  description: "Create a Preflight account or continue as a guest.",
};

export default function SignupPage() {
  return (
    <div className="mx-auto flex min-h-[calc(100vh-8rem)] max-w-wide items-center justify-center px-[var(--page-padding-x)] py-16">
      <Suspense fallback={null}>
        <SignupForm />
      </Suspense>
    </div>
  );
}
