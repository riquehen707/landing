import { HomePageTemplate } from "@/app/_templates/home/home-page-template";
import {
  getFeaturedLandingVariants,
  niches,
  offers,
  totalVariantCount,
  trafficContexts,
} from "@/app/_lib/landing-data";

export default function Home() {
  return (
    <HomePageTemplate
      featuredVariants={getFeaturedLandingVariants()}
      niches={niches}
      offers={offers}
      trafficContexts={trafficContexts}
      totalVariantCount={totalVariantCount}
    />
  );
}
