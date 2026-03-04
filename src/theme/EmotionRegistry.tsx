"use client";

//#region import
import { useState } from "react";
import { useServerInsertedHTML } from "next/navigation";
import createCache from "@emotion/cache";
import { CacheProvider } from "@emotion/react";
//#endregion

interface IEmotionRegistryProps {
  children: React.ReactNode;
}

export const EmotionRegistry = ({ children }: IEmotionRegistryProps) => {
  const [cache] = useState(() => {
    const emotionCache = createCache({ key: "css", prepend: true });
    emotionCache.compat = true;
    return emotionCache;
  });

  useServerInsertedHTML(() => {
    const entries = Object.entries(cache.inserted);
    if (entries.length === 0) return null;

    let styles = "";
    const dataEmotionAttribute = cache.key;
    const names: string[] = [];

    entries.forEach(([name, value]) => {
      if (typeof value === "string") {
        names.push(name);
        styles += value;
      }
    });

    if (styles.length === 0) return null;

    return (
      <style
        key={dataEmotionAttribute}
        data-emotion={`${dataEmotionAttribute} ${names.join(" ")}`}
        dangerouslySetInnerHTML={{ __html: styles }}
      />
    );
  });

  return <CacheProvider value={cache}>{children}</CacheProvider>;
};
