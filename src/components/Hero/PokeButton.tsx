"use client";

import clsx from "clsx";
import { type ComponentPropsWithoutRef, useState } from "react";

import styles from "./PokeButton.module.css";

const COLORS = ["orange", "yellow", "green", "blue", "purple", "pink"] as const;

const TURN = 45;

export type PokeButtonProps = ComponentPropsWithoutRef<"button"> & {
  "aria-label": string;
  /** The color before the first poke. */
  color: (typeof COLORS)[number];
  /** The angle before the first poke, in degrees. */
  angle?: number;
};

/** Each poke turns the icon inside and gives it the next shape color. */
const PokeButton: React.FC<PokeButtonProps> = ({
  color,
  angle = 0,
  className,
  style,
  onClick,
  ...props
}) => {
  const [pokes, setPokes] = useState(0);
  const currentColor = COLORS[(COLORS.indexOf(color) + pokes) % COLORS.length];

  return (
    <button
      type="button"
      className={clsx(styles.root, className)}
      style={
        {
          "--poke-color": `var(--color-${currentColor})`,
          "--poke-angle": `${angle + pokes * TURN}deg`,
          ...style,
        } as React.CSSProperties
      }
      onClick={(event) => {
        setPokes((count) => count + 1);
        onClick?.(event);
      }}
      {...props}
    />
  );
};

export default PokeButton;
