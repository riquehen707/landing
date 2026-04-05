import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { LandingVariantTemplate } from "@/app/_templates/landing/landing-variant-template";
import {
  getAllLandingParams,
  getLandingVariant,
  getSiblingLandingVariants,
  type LandingRouteParams,
} from "@/app/_lib/landing-data";

type Props = {
  params: Promise<LandingRouteParams>;
};

export function generateStaticParams() {
  return getAllLandingParams();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const variant = getLandingVariant(await params);

  if (!variant) {
    return {
      title: "Variação não encontrada",
    };
  }

  return {
    title: variant.seoTitle,
    description: variant.seoDescription,
  };
}

export default async function LandingVariantPage({ params }: Props) {
  const variant = getLandingVariant(await params);

  if (!variant) {
    notFound();
  }

  return (
    <LandingVariantTemplate
      variant={variant}
      relatedVariants={getSiblingLandingVariants(variant)}
    />
  );
}
