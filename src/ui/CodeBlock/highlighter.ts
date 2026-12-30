import { createHighlighterCoreSync } from "shiki/core";
import { createJavaScriptRegexEngine } from "shiki/engine/javascript";
import css from "shiki/langs/css.mjs";
import html from "shiki/langs/html.mjs";
import tsx from "shiki/langs/tsx.mjs";
import ts from "shiki/langs/typescript.mjs";
import theme from "shiki/themes/github-dark-dimmed.mjs";

export type CodeLang = "css" | "html" | "text" | "ts" | "tsx";

const highlighter = createHighlighterCoreSync({
  engine: createJavaScriptRegexEngine(),
  langs: [css, html, ts, tsx],
  themes: [theme],
});

export const { bg, fg } = highlighter.getTheme(theme);

export const highlight = (code: string, lang: CodeLang) =>
  highlighter.codeToTokensBase(code, { lang, theme });
