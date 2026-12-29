import clsx from "clsx";
import { type ComponentPropsWithoutRef, Fragment } from "react";

import styles from "./CodeBlock.module.css";
import { bg, type CodeLang, fg, highlight } from "./highlighter";

export type CodeBlockProps = Omit<
  ComponentPropsWithoutRef<"pre">,
  "children"
> & {
  code: string;
  /** Without one, the code isn't highlighted. */
  lang?: CodeLang;
};

/**
 * Highlights with Shiki while it renders. Render it on the server: in a client
 * component, the whole highlighter would be sent to the browser.
 */
const CodeBlock: React.FC<CodeBlockProps> = ({
  code,
  lang = "text",
  className,
  style,
  ...props
}) => {
  return (
    <pre
      // biome-ignore lint/a11y/noNoninteractiveTabindex: Safari can't scroll it by keyboard otherwise
      tabIndex={0}
      className={clsx(styles.root, className)}
      style={{ color: fg, backgroundColor: bg, ...style }}
      {...props}
    >
      <code className={styles.code}>
        {highlight(code.trimEnd(), lang).map((line, i) => (
          // biome-ignore lint/suspicious/noArrayIndexKey: the code never changes
          <Fragment key={i}>
            {i > 0 ? "\n" : null}
            {line.map(({ content, color, offset }) => (
              <span key={offset} style={{ color }}>
                {content}
              </span>
            ))}
          </Fragment>
        ))}
      </code>
    </pre>
  );
};

export default CodeBlock;
