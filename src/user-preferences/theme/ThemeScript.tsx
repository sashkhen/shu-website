import {
  DEFAULT_THEME_VARIANT,
  THEME_COLORS,
  THEME_MODES,
  THEME_VARIANTS,
  type Theme,
  themeMode,
  themeVariant,
} from ".";

export const THEME_SCRIPT_CONFIG = {
  cookies: { mode: themeMode.name, variant: themeVariant.name },
  modes: THEME_MODES,
  variants: THEME_VARIANTS,
  defaultVariant: DEFAULT_THEME_VARIANT,
  colors: THEME_COLORS,
};

/**
 * Theme → <html data-theme-*> (CSS restyles from them) and the theme-color
 * tags. Runs as the inline script before the first paint, reading the
 * cookies, and after every change (setTheme), given the new theme – so a
 * change applies even when cookies can't be saved. It's inlined as source
 * text, so it can't use anything but its arguments.
 */
export function applyTheme(config: typeof THEME_SCRIPT_CONFIG, theme?: Theme) {
  // cookies are user input: anything but a known value counts as unset
  const read = <T extends string>(name: string, values: readonly T[]) => {
    try {
      const raw = document.cookie.match(`(?:^|; )${name}=([^;]*)`)?.[1];
      return values.find((value) => value === decodeURIComponent(raw ?? ""));
    } catch {
      return undefined; // malformed encoding
    }
  };

  const mode = theme ? theme.mode : read(config.cookies.mode, config.modes);
  const variant =
    theme?.variant ??
    read(config.cookies.variant, config.variants) ??
    config.defaultVariant;

  const root = document.documentElement.dataset;
  if (mode) root.themeMode = mode;
  else if (theme) delete root.themeMode;
  root.themeVariant = variant;

  // a tag per OS color scheme – both get the chosen mode's color, if any
  for (const scheme of config.modes) {
    const media = `(prefers-color-scheme: ${scheme})`;
    let meta = document.querySelector<HTMLMetaElement>(
      `meta[name="theme-color"][media="${media}"]`
    );

    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "theme-color";
      meta.media = media;
      document.head.append(meta);
    }

    meta.content = config.colors[mode ?? scheme][variant];
  }
}

const script = `(${applyTheme})(${JSON.stringify(THEME_SCRIPT_CONFIG)})`;

/**
 * Goes in <head>. Pages stay static: the server renders the default theme
 * for everyone (reading cookies would make every route dynamic), and the
 * script applies the user's before the browser paints.
 *
 * React must not render the theme-color tags: while hydrating it adopts a
 * matching <meta> it finds, which breaks once applyTheme changes it. So the
 * script creates them, and <noscript> has the default's.
 */
const ThemeScript: React.FC = () => (
  <>
    <script
      // biome-ignore lint/security/noDangerouslySetInnerHtml: our own code and constants, nothing user-provided
      dangerouslySetInnerHTML={{ __html: script }}
    />
    <noscript>
      {THEME_MODES.map((scheme) => (
        <meta
          key={scheme}
          name="theme-color"
          media={`(prefers-color-scheme: ${scheme})`}
          content={THEME_COLORS[scheme][DEFAULT_THEME_VARIANT]}
        />
      ))}
    </noscript>
  </>
);

export default ThemeScript;
