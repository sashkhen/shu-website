"use client";

import clsx from "clsx";
import type { ComponentPropsWithoutRef } from "react";
import { FormattedMessage, useIntl } from "react-intl";
import DorkaIcon from "@/icons/DorkaIcon";
import ShapeIcon, { type Shape } from "@/icons/ShapeIcon";
import { LabelBar } from "../LabelBar";
import styles from "./Hero.module.css";
import PokeButton, { type PokeButtonProps } from "./PokeButton";

const SHAPES: (Pick<PokeButtonProps, "angle" | "color"> & {
  shape: Exclude<Shape, "circle">;
})[] = [
  { shape: "square", color: "pink", angle: 14 },
  { shape: "ring", color: "purple" },
  { shape: "cross", color: "green", angle: -10 },
  { shape: "triangle", color: "yellow", angle: -8 },
  { shape: "stripes", color: "blue", angle: -6 },
];

export type HeroProps = Omit<ComponentPropsWithoutRef<"section">, "children">;

const Hero: React.FC<HeroProps> = ({ className, ...props }) => {
  const intl = useIntl();
  const name = intl.formatMessage({ id: "hero.name" });

  return (
    <section
      aria-label={intl.formatMessage({ id: "hero.label" })}
      className={clsx(styles.root, className)}
      {...props}
    >
      <div className={styles.stage}>
        <p className={styles.greeting}>
          <FormattedMessage id="hero.greeting" />
        </p>
        <h1 className={styles.name}>
          {/* screen readers may spell out a word split into letters */}
          <span className="sr-only">{name}</span>
          <span aria-hidden="true">
            {[...name].map((letter, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: letters repeat and never reorder
              <span key={i} className={styles.letter}>
                {letter}
              </span>
            ))}
          </span>
        </h1>
        <div className={styles.tagline}>
          <p>
            <FormattedMessage id="hero.tagline" />
          </p>
          <p>
            <FormattedMessage id="hero.stack" />
          </p>
        </div>
        <PokeButton
          className={styles.dorka}
          color="orange"
          angle={-4}
          aria-label={intl.formatMessage({ id: "hero.poke.dorka" })}
        >
          <DorkaIcon />
        </PokeButton>
        <p className={styles.role}>
          <LabelBar>
            <FormattedMessage id="hero.role" />
          </LabelBar>
        </p>
        {SHAPES.map(({ shape, ...shapeProps }) => (
          <PokeButton
            key={shape}
            className={clsx(styles.shape, styles[shape])}
            aria-label={intl.formatMessage({ id: `hero.poke.${shape}` })}
            {...shapeProps}
          >
            <ShapeIcon shape={shape} fill="currentColor" />
          </PokeButton>
        ))}
      </div>
    </section>
  );
};

export default Hero;
