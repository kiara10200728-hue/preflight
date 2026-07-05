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

export function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectTo = searchParams.get("next") ?? "/onboarding/domain";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(
    searchParams.get("error")
  );
  const [loading, setLoading] = useState(false);
  const [guestLoading, setGuestLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setLoading(true);

    const supabase = createClient();
    const { error: signInError } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (signInError) {
      setError(signInError.message);
      setLoading(false);
      return;
    }

    router.push(redirectTo);
    router.refresh();
  }

  async function handleGuestContinue() {
    setError(null);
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
        <h1 className="font-heading text-h2 text-ink">Sign in</h1>
        <p className="mt-2 font-body text-body-sm text-stone">
          Pick up where you left off, or continue as a guest to try a few
          questions first.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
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
          autoComplete="current-password"
          required
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          placeholder="Your password"
        />

        {error && (
          <p className="font-body text-body-sm text-error" role="alert">
            {error}
          </p>
        )}

        <Button type="submit" className="w-full" disabled={loading || guestLoading}>
          {loading ? "Signing in…" : "Sign in"}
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
        No account yet?{" "}
        <Link
          href={`/signup${redirectTo !== "/" ? `?next=${encodeURIComponent(redirectTo)}` : ""}`}
          className={`text-signal underline-offset-2 hover:underline ${linkFocus}`}
        >
          Create one
        </Link>
      </p>
    </Card>
  );
}
