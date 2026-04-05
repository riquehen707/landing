import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { cn } from "@/app/_lib/cn";

import styles from "./base-ui.module.scss";

export function IconBadge({
  icon,
  className,
}: {
  icon?: React.ReactNode;
  className?: string;
}) {
  if (!icon) {
    return null;
  }

  return <span className={cn(styles.iconBadge, className)}>{icon}</span>;
}

export function Pill({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <span className={cn(styles.pill, className)}>{children}</span>;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  className,
}: {
  eyebrow: string;
  title: string;
  description: string;
  className?: string;
}) {
  return (
    <div className={cn(styles.sectionHeader, className)}>
      <p className={styles.eyebrow}>{eyebrow}</p>
      <h2 className={styles.title}>{title}</h2>
      <p className={styles.description}>{description}</p>
    </div>
  );
}

export function InlineLink({
  href,
  children,
  className,
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Link href={href} className={cn(styles.inlineLink, className)}>
      <ArrowRight className={styles.inlineIcon} />
      {children}
    </Link>
  );
}
