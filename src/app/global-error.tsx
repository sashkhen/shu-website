"use client";

import "./globals.css";

import { useEffect, useRef } from "react";

import styles from "./global-error.module.css";

/** Replaces the root layout when it crashes: no saved theme, texts or fonts from there. */
export default function GlobalError({ retry }: { retry: () => void }) {
  const titleRef = useRef<HTMLHeadingElement>(null);

  // screen readers announce it, like in PageError
  useEffect(() => titleRef.current?.focus(), []);

  return (
    <html lang="en" className={styles.root}>
      <head>
        <title>Something broke</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body className={styles.body}>
        <h1 ref={titleRef} className={styles.title} tabIndex={-1}>
          Something broke
        </h1>
        <p className={styles.hint}>
          It&apos;s not you, it&apos;s my code. Trying again might help.
        </p>
        <div className={styles.actions}>
          <button type="button" className={styles.button} onClick={retry}>
            Try again
          </button>
          <a className={styles.link} href="/">
            Return Home
          </a>
        </div>
      </body>
    </html>
  );
}
