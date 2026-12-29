"use client";

import { RadioGroup as BaseRadioGroup } from "@base-ui/react/radio-group";
import clsx from "clsx";
import { useImperativeHandle, useRef } from "react";

import useSlidingIndicator from "@/hooks/useSlidingIndicator";

import styles from "./RadioGroup.module.css";

export type RadioGroupRootProps<Value> = BaseRadioGroup.Props<Value> & {
  /** A string only: `clsx` ignores the function Base UI also accepts. */
  className?: string;
  size?: "small" | "medium";
};

const RadioGroupRoot = <Value,>({
  size = "medium",
  className,
  ref,
  ...props
}: RadioGroupRootProps<Value>) => {
  const rootRef = useRef<HTMLDivElement>(null);

  // the component needs its own ref, so the caller gets the same element
  useImperativeHandle(ref, () => rootRef.current as HTMLDivElement, []);
  useSlidingIndicator(rootRef, "[data-checked]");

  return (
    <BaseRadioGroup
      data-size={size}
      {...props}
      ref={rootRef}
      className={clsx(styles.root, className)}
    />
  );
};

export default RadioGroupRoot;
