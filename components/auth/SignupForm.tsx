"use client";

import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { createClient } from "@/lib/supabase/client";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { FormEvent, useState } from "react";

const linkFocus =
  "rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal/40 focus-visible:ring-offset-2 focus-visible:ring-offset-paper";

export function SignupForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectTo = searchParams.get("next") ?? "/onboarding/domain";

  const [displayName, setDisplayName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [guestLoading, setGuestLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setMessage(null);
    setLoading(true);

    const supabase = createClient();
    const { data, error: signUpError } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          display_name: displayName.trim() || "Guest",
        },
        emailRedirectTo: `${window.location.origin}/auth/callback?next=${encodeURIComponent(redirectTo)}`,
      },
    });

    if (signUpError) {
      setError(signUpError.message);
      setLoading(false);
      return;
    }

    if (data.session) {
      router.push(redirectTo);
      router.refresh();
      return;
    }

    setMessage(
      "Check your email for a confirmation link, then sign in to continue."
    );
    setLoading(false);
  }

  async function handleGuestContinue() {
    setError(null);
    setMessage(null);
    setGuestLoading(true);

    const supabase = createClient();
    const { error: guestError } = await supabase.auth.signInAnonymously();

    if (guestError) {
      setError(guestError.message);
      setGuestLoading(false);
      return;
    }

    router.push(redirectTo);
    router.refresh();
  }

  return (
    <Card padding="lg" className="w-full max-w-md">
      <div className="mb-8">
        <h1 className="font-heading text-h2 text-ink">Create account</h1>
        <p className="mt-2 font-body text-body-sm text-stone">
          Save your progress across sessions. Or skip sign-up and try as a
          guest.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Display name"
          type="text"
          name="displayName"
          autoComplete="name"
          value={displayName}
          onChange={(event) => setDisplayName(event.target.value)}
          placeholder="How should we address you?"
        />
        <Input
          label="Email"
          type="email"
          name="email"
          autoComplete="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="you@example.com"
        />
        <Input
          label="Password"
          type="password"
          name="password"
          autoComplete="new-password"
          required
          minLength={8}
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          placeholder="At least 8 characters"
        />

        {error && (
          <p className="font-body text-body-sm text-error" role="alert">
            {error}
          </p>
        )}

        {message && (
          <p className="font-body text-body-sm text-success" role="status">
            {message}
          </p>
        )}

        <Button type="submit" className="w-full" disabled={loading || guestLoading}>
          {loading ? "Creating account…" : "Create account"}
        </Button>
      </form>

      <div className="my-6 flex items-center gap-4">
        <div className="h-px flex-1 bg-mist" />
        <span className="font-body text-caption text-stone">or</span>
        <div className="h-px flex-1 bg-mist" />
      </div>

      <Button
        type="button"
        variant="secondary"
        className="w-full"
        disabled={loading || guestLoading}
        onClick={handleGuestContinue}
      >
        {guestLoading ? "Starting guest session…" : "Continue as guest"}
      </Button>

      <p className="mt-8 text-center font-body text-body-sm text-stone">
        Already have an account?{" "}
        <Link
          href={`/login${redirectTo !== "/" ? `?next=${encodeURIComponent(redirectTo)}` : ""}`}
          className={`text-signal underline-offset-2 hover:underline ${linkFocus}`}
        >
          Sign in
        </Link>
      </p>
    </Card>
  );
}
