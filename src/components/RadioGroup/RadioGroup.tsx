"use client";

import { RadioGroup as BaseRadioGroup } from "@base-ui/react/radio-group";
import clsx from "clsx";
import { useEffect, useLayoutEffect, useRef } from "react";

const useSafeLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

import styles from "./RadioGroup.module.css";

export type RadioGroupProps<Value> = BaseRadioGroup.Props<Value>;

const syncIndex = (root: HTMLElement) => {
  const radios = root.querySelectorAll('[role="radio"]');
  const checked = root.querySelector('[role="radio"][data-checked]');
  const index = checked ? Array.from(radios).indexOf(checked) : -1;
  root.style.setProperty("--radio-group-index", String(index));
  root.dataset.ready = "true";
};

/**
 * A row of options with exactly one picked, drawn as a segmented control.
 * Built on Base UI's `RadioGroup`: arrow keys move between the options.
 * Fill it with `Radio`s and name it with `aria-label` or `aria-labelledby`.
 */
const RadioGroup = <Value,>({
  className,
  ...props
}: RadioGroupProps<Value>) => {
  const rootRef = useRef<HTMLDivElement>(null);

  useSafeLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    syncIndex(root);

    const observer = new MutationObserver(() => syncIndex(root));
    observer.observe(root, {
      attributes: true,
      attributeFilter: ["data-checked"],
      subtree: true,
    });

    return () => observer.disconnect();
  }, []);

  return (
    <BaseRadioGroup
      {...props}
      ref={rootRef}
      className={clsx(styles.root, className)}
    />
  );
};

export default RadioGroup;
