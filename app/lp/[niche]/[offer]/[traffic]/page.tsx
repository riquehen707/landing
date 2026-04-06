import type { Metadata } from "next";

import { PsychologistsLanding } from "@/app/components/psychologists-landing/psychologists-landing";
import {
  buildLandingContext,
  type LandingRouteParams,
} from "@/app/components/psychologists-landing/psychologists-landing-content";

type DynamicLandingPageProps = {
  params: Promise<LandingRouteParams>;
};

export async function generateMetadata({
  params,
}: DynamicLandingPageProps): Promise<Metadata> {
  const context = buildLandingContext(await params);

  return {
    title: context.seoTitle,
    description: context.seoDescription,
    keywords: context.keywords,
    openGraph: {
      title: context.seoTitle,
      description: context.seoDescription,
      type: "website",
      locale: "pt_BR",
    },
    twitter: {
      card: "summary_large_image",
      title: context.seoTitle,
      description: context.seoDescription,
    },
  };
}

export default async function DynamicLandingPage({
  params,
}: DynamicLandingPageProps) {
  const context = buildLandingContext(await params);

  return <PsychologistsLanding context={context} />;
}
