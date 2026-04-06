import type { Metadata } from "next";

import { PsychologistsLanding } from "@/app/components/psychologists-landing/psychologists-landing";
import { buildLandingContext } from "@/app/components/psychologists-landing/psychologists-landing-content";

export const metadata: Metadata = {
  title: "Psicólogas com agenda previsível",
  description:
    "Landing page desenhada para psicólogas que querem mais pacientes, agenda organizada e comunicação ética.",
};

export default function HomePage() {
  const context = buildLandingContext();

  return <PsychologistsLanding context={context} />;
}
