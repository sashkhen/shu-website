import type { MDXComponents } from "mdx/types";
import { cacheLife } from "next/cache";
import type { ComponentProps, ReactElement } from "react";

import { CodeBlock, type CodeBlockProps, type CodeLang } from "@/ui/CodeBlock";
import { Link } from "@/ui/Link";

// the highlighter reads the clock, which Next only allows in cached components
async function CachedCodeBlock(
  props: Pick<CodeBlockProps, "children" | "lang">
) {
  "use cache";
  cacheLife("max");

  return <CodeBlock {...props} />;
}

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
  // MDX renders a fenced block as <pre><code className="language-css">
  pre: ({ children }) => {
    const { className, children: code } = (
      children as ReactElement<ComponentProps<"code">>
    ).props;

    return (
      <CachedCodeBlock
        lang={className?.replace("language-", "") as CodeLang | undefined}
      >
        {String(code)}
      </CachedCodeBlock>
    );
  },
};

export function useMDXComponents(): MDXComponents {
  return components;
}
