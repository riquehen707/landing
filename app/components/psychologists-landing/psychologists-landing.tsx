import type { PsychologistsLandingContext } from "./psychologists-landing-content";
import {
  LandingAnchorRail,
  LandingDiagnosisSection,
  LandingFaq,
  LandingFinalCta,
  LandingHeader,
  LandingHero,
  LandingMobileCta,
  LandingOffers,
  LandingPillars,
  LandingProcess,
  LandingQualification,
  LandingSignalBand,
} from "./psychologists-landing-sections";
import styles from "./psychologists-landing.module.scss";

type PsychologistsLandingProps = {
  context: PsychologistsLandingContext;
};

export function PsychologistsLanding({
  context,
}: PsychologistsLandingProps) {
  return (
    <main className={styles.page}>
      <div className={styles.mesh} aria-hidden="true" />

      <LandingHeader whatsappHref={context.whatsappHref} />
      <LandingHero context={context} />
      <LandingAnchorRail />
      <LandingSignalBand />
      <LandingDiagnosisSection />
      <LandingPillars />
      <LandingProcess />
      <LandingQualification />
      <LandingOffers whatsappHref={context.whatsappHref} />
      <LandingFaq />
      <LandingFinalCta
        whatsappHref={context.whatsappHref}
        whatsappNumber={context.whatsappNumber}
      />
      <LandingMobileCta whatsappHref={context.whatsappHref} />
    </main>
  );
}
