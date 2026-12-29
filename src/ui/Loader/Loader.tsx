import clsx from "clsx";
import type { ComponentPropsWithoutRef } from "react";

import ShapeIcon from "@/icons/ShapeIcon";

import styles from "./Loader.module.css";

export type LoaderProps = ComponentPropsWithoutRef<"div">;

const SHAPES = [
  { shape: "circle", color: "var(--color-orange)" },
  { shape: "square", color: "var(--color-purple)" },
  { shape: "triangle", color: "var(--color-green)" },
] as const;

const Loader: React.FC<LoaderProps> = ({ className, ...props }) => {
  return (
    <div className={clsx(styles.root, className)} {...props}>
      {SHAPES.map(({ shape, color }) => (
        <ShapeIcon
          key={shape}
          className={styles.shape}
          shape={shape}
          color={color}
          fill="currentColor"
        />
      ))}
    </div>
  );
};

export default Loader;
