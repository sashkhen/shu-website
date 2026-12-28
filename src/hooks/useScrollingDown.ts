import { useEffect, useState } from "react";

/** True while the last scroll went down, false at the top of the page. */
const useScrollingDown = (threshold = 8) => {
  const [scrollingDown, setScrollingDown] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;

    const handleScroll = () => {
      // Safari's bounce scrolls past both ends of the page
      const maxY = document.documentElement.scrollHeight - window.innerHeight;
      const y = Math.max(0, Math.min(window.scrollY, maxY));

      if (y > 0 && Math.abs(y - lastY) < threshold) return;

      setScrollingDown(y > lastY);
      lastY = y;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, [threshold]);

  return scrollingDown;
};

export default useScrollingDown;
