import type { MDXComponents } from "mdx/types";

import { Link } from "@/ui/Link";

const components: MDXComponents = {
  a: ({ href = "", children }) => {
    if (href.startsWith("http")) {
      return (
        <Link href={href} arrow="up-right" target="_blank">
          {children}
        </Link>
      );
    }

    return (
      <Link href={href} arrow={href.startsWith("#") ? undefined : "right"}>
        {children}
      </Link>
    );
  },
};

export function useMDXComponents(): MDXComponents {
  return components;
}
