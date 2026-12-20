import debounce from "lodash.debounce";
import { useEffect, useEffectEvent } from "react";

const useOnScroll = (callback: () => void, ms = 100) => {
  const onScroll = useEffectEvent(callback);

  useEffect(() => {
    const debouncedHandleScroll = debounce(() => onScroll(), ms);

    window.addEventListener("scroll", debouncedHandleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", debouncedHandleScroll);
      debouncedHandleScroll.cancel();
    };
  }, [ms]);
};

export default useOnScroll;
