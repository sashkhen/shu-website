import clsx from "clsx";
import type { ComponentPropsWithoutRef } from "react";
import { FormattedMessage } from "react-intl";

import ShapeIcon, { type ShapeIconProps } from "@/icons/ShapeIcon";

import styles from "./About.module.css";

const Divider: React.FC<Pick<ShapeIconProps, "shape" | "color">> = (props) => (
  <>
    <span className="sr-only">, </span>
    <ShapeIcon className={styles.shape} fill="currentColor" {...props} />
  </>
);

export type AboutProps = Omit<ComponentPropsWithoutRef<"h2">, "children">;

const About: React.FC<AboutProps> = ({ className, ...props }) => {
  return (
    <h2 className={clsx(styles.root, className)} {...props}>
      <FormattedMessage
        id="about.sentence"
        values={{
          shape1: <Divider key="1" shape="circle" color="var(--color-blue)" />,
          shape2: (
            <Divider key="2" shape="square" color="var(--color-orange)" />
          ),
          shape3: (
            <Divider key="3" shape="triangle" color="var(--color-green)" />
          ),
          shape4: <Divider key="4" shape="cross" color="var(--color-purple)" />,
          shape5: <Divider key="5" shape="circle" color="var(--color-pink)" />,
          shape6: (
            <Divider key="6" shape="square" color="var(--color-yellow)" />
          ),
        }}
      />
    </h2>
  );
};

export default About;
