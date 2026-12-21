import { useEffect, useEffectEvent } from "react";

const useFontsLoaded = (callback: () => void) => {
  const onFontsLoaded = useEffectEvent(callback);

  useEffect(() => {
    let active = true;

    document.fonts.ready.then(() => {
      if (active) onFontsLoaded();
    });

    return () => {
      active = false;
    };
  }, []);
};

export default useFontsLoaded;
