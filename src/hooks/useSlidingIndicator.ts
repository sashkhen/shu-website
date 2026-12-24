import { type RefObject, useEffect, useLayoutEffect } from "react";

import useFontsLoaded from "./useFontsLoaded";
import useOnResize from "./useOnResize";

const useSafeLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

const sync = (container: HTMLElement, selector: string) => {
  const el = container.querySelector<HTMLElement>(selector);
  if (el) {
    const s = container.style;
    s.setProperty("--indicator-left", `${el.offsetLeft}px`);
    s.setProperty("--indicator-top", `${el.offsetTop}px`);
    s.setProperty("--indicator-width", `${el.offsetWidth}px`);
    s.setProperty("--indicator-height", `${el.offsetHeight}px`);
    container.dataset.indicatorReady = "true";
  } else {
    delete container.dataset.indicatorReady;
  }
};

const useSlidingIndicator = (
  ref: RefObject<HTMLElement | null>,
  activeSelector: string
) => {
  useSafeLayoutEffect(() => {
    const container = ref.current;
    if (!container) return;

    sync(container, activeSelector);

    const attrMatch = activeSelector.match(/\[([^\]=]+)/);
    const observer = new MutationObserver(() =>
      sync(container, activeSelector)
    );
    observer.observe(container, {
      subtree: true,
      childList: true,
      attributes: true,
      ...(attrMatch && { attributeFilter: [attrMatch[1]] }),
    });

    return () => observer.disconnect();
  }, [activeSelector]);

  useOnResize(() => {
    if (ref.current) sync(ref.current, activeSelector);
  });

  useFontsLoaded(() => {
    if (ref.current) sync(ref.current, activeSelector);
  });
};

export default useSlidingIndicator;
