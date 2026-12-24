"use client";

import { RadioGroup as BaseRadioGroup } from "@base-ui/react/radio-group";
import clsx from "clsx";
import { useRef } from "react";

import useSlidingIndicator from "@/hooks/useSlidingIndicator";

import styles from "./RadioGroup.module.css";

export type RadioGroupProps<Value> = BaseRadioGroup.Props<Value>;

const RadioGroup = <Value,>({
  className,
  ...props
}: RadioGroupProps<Value>) => {
  const rootRef = useRef<HTMLDivElement>(null);

  useSlidingIndicator(rootRef, "[data-checked]");

  return (
    <BaseRadioGroup
      {...props}
      ref={rootRef}
      className={clsx(styles.root, className)}
    />
  );
};

export default RadioGroup;
