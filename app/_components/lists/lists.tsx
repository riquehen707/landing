import { ChevronDown } from "lucide-react";

import { IconBadge } from "@/app/_components/base/base-ui";
import { cn } from "@/app/_lib/cn";

import styles from "./lists.module.scss";

export function ProofList({
  title,
  items,
  icon,
  className,
}: {
  title: string;
  items: string[];
  icon?: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn(styles.proofList, className)}>
      <div className={styles.proofHeader}>
        <h3 className={styles.proofTitle}>{title}</h3>
        <IconBadge icon={icon} />
      </div>
      <ul className={styles.proofItems}>
        {items.map((item) => (
          <li key={item} className={styles.proofItem}>
            <span className={styles.bullet} />
            <span className={styles.proofText}>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function FaqList({
  items,
  className,
}: {
  items: Array<{ question: string; answer: string }>;
  className?: string;
}) {
  return (
    <div className={cn(styles.faqList, className)}>
      {items.map((item) => (
        <details key={item.question} className={styles.faqItem}>
          <summary className={styles.faqSummary}>
            <span>{item.question}</span>
            <ChevronDown className={styles.faqChevron} />
          </summary>
          <p className={styles.faqAnswer}>{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
