import type { Metadata } from "next";
import { DomainsGrid } from "@/components/landing/DomainsGrid";
import { FinalCTA } from "@/components/landing/FinalCTA";
import { HeroExchange } from "@/components/landing/HeroExchange";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { PainPoint } from "@/components/landing/PainPoint";

export const metadata: Metadata = {
  title: "Preflight — Mock interviews with scored feedback",
  description:
    "Domain-specific mock interview practice with instant, specific feedback on what you actually said.",
};

export default function Home() {
  return (
    <>
      <HeroExchange />
      <HowItWorks />
      <DomainsGrid />
      <PainPoint />
      <FinalCTA />
    </>
  );
}
