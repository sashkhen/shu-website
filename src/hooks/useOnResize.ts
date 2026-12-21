import debounce from "lodash.debounce";
import { useEffect, useEffectEvent } from "react";

const useOnResize = (callback: () => void, ms = 100) => {
  const onResize = useEffectEvent(callback);

  useEffect(() => {
    const debouncedHandleResize = debounce(() => onResize(), ms);

    window.addEventListener("resize", debouncedHandleResize);

    return () => {
      window.removeEventListener("resize", debouncedHandleResize);
      debouncedHandleResize.cancel();
    };
  }, [ms]);
};

export default useOnResize;
