import clsx from "clsx";
import type { ComponentPropsWithoutRef } from "react";
import { FormattedMessage } from "react-intl";

import ShapeIcon, { type Shape } from "@/icons/ShapeIcon";
import { Link } from "@/ui/Link";

import styles from "./CaseStudy.module.css";

const FACTS: { id: string; shape: Shape; color: string }[] = [
  { id: "caseStudy.fact.theme", shape: "circle", color: "blue" },
  { id: "caseStudy.fact.fallback", shape: "square", color: "pink" },
  { id: "caseStudy.fact.contrast", shape: "triangle", color: "green" },
  { id: "caseStudy.fact.build", shape: "cross", color: "orange" },
];

export type CaseStudyProps = Omit<ComponentPropsWithoutRef<"div">, "children">;

const CaseStudy: React.FC<CaseStudyProps> = ({ className, ...props }) => {
  return (
    <div className={clsx(styles.root, className)} {...props}>
      <h2 className={styles.title}>
        <FormattedMessage id="caseStudy.title" />
      </h2>
      <div className={styles.details}>
        <ul className={styles.facts}>
          {FACTS.map(({ id, shape, color }) => (
            <li key={id} className={styles.fact}>
              <ShapeIcon
                shape={shape}
                className={styles.shape}
                size="0.875rem"
                color={`var(--color-${color})`}
                fill="currentColor"
              />
              <span>
                <FormattedMessage id={id} />
              </span>
            </li>
          ))}
        </ul>
        <Link
          className={styles.link}
          href="/work/how-this-site-is-built"
          arrow="right"
        >
          <FormattedMessage id="caseStudy.link" />
        </Link>
      </div>
    </div>
  );
};

export default CaseStudy;
