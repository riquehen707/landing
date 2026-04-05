import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { IconBadge, Pill } from "@/app/_components/base/base-ui";
import { cn } from "@/app/_lib/cn";
import type { LandingVariant } from "@/app/_lib/landing-data";

import styles from "./cards.module.scss";

export function MetricTile({
  value,
  label,
  icon,
  className,
}: {
  value: string;
  label: string;
  icon?: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn(styles.metricTile, className)}>
      <div className={styles.metricHeader}>
        <span className={styles.metricLabel}>Sinal</span>
        <IconBadge icon={icon} />
      </div>
      <div>
        <p className={styles.metricValue}>{value}</p>
        <p className={styles.metricDescription}>{label}</p>
      </div>
    </div>
  );
}

export function SignalPanel({
  eyebrow,
  title,
  items,
  footer,
  icon,
  className,
}: {
  eyebrow: string;
  title: string;
  items: string[];
  footer: string;
  icon?: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn(styles.signalPanel, className)}>
      <div className={styles.cardHeader}>
        <div>
          <p className={styles.metricLabel}>{eyebrow}</p>
          <h3 className={styles.panelTitle}>{title}</h3>
        </div>
        <IconBadge icon={icon} />
      </div>
      <ul className={styles.panelItems}>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <p className={styles.panelFooter}>{footer}</p>
    </div>
  );
}

export function ModuleCard({
  eyebrow,
  title,
  description,
  icon,
  className,
}: {
  eyebrow: string;
  title: string;
  description: string;
  icon?: React.ReactNode;
  className?: string;
}) {
  return (
    <article className={cn(styles.moduleCard, className)}>
      <div className={styles.cardHeader}>
        <p className={styles.metricLabel}>{eyebrow}</p>
        <IconBadge icon={icon} />
      </div>
      <div>
        <h3 className={styles.cardTitle}>{title}</h3>
        <p className={styles.cardDescription}>{description}</p>
      </div>
    </article>
  );
}

export function ExperimentCard({
  step,
  title,
  description,
  icon,
  className,
}: {
  step: string;
  title: string;
  description: string;
  icon?: React.ReactNode;
  className?: string;
}) {
  return (
    <article className={cn(styles.experimentCard, className)}>
      <div className={styles.cardHeader}>
        <span className={styles.step}>{step}</span>
        <IconBadge icon={icon} />
      </div>
      <div>
        <h3 className={styles.cardTitle}>{title}</h3>
        <p className={styles.cardDescription}>{description}</p>
      </div>
    </article>
  );
}

export function VariantCard({
  variant,
  ctaLabel = "Abrir variação",
  className,
}: {
  variant: LandingVariant;
  ctaLabel?: string;
  className?: string;
}) {
  return (
    <Link href={variant.route} className={cn(styles.variantCard, className)}>
      <div className={styles.variantPills}>
        <Pill>{variant.niche.label}</Pill>
        <Pill>{variant.offer.label}</Pill>
        <Pill>{variant.traffic.label}</Pill>
      </div>
      <div>
        <h3 className={styles.panelTitle}>{variant.title}</h3>
        <p className={styles.variantDescription}>{variant.description}</p>
      </div>
      <div className={styles.variantFooter}>
        <span className={styles.variantTimeline}>{variant.offer.timeline}</span>
        <span className={styles.variantAction}>
          {ctaLabel}
          <ArrowUpRight className={styles.variantArrow} />
        </span>
      </div>
    </Link>
  );
}
