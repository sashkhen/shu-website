import "client-only";

/**
 * Client-side cookies, shaped like Next's server `cookies()` (next/headers):
 * `cookies.get(name)?.value`, `cookies.set(name, value, options)`.
 * Values are URI-encoded, the same as the server does.
 */

export type CookieOptions = {
  path?: string;
  /** Seconds. */
  maxAge?: number;
  expires?: Date;
  sameSite?: "lax" | "strict" | "none";
  secure?: boolean;
};

export type Cookie = { name: string; value: string };

const decode = (value: string) => {
  try {
    return decodeURIComponent(value);
  } catch {
    return value; // not encoded by us, keep it as is
  }
};

const getAll = (): Cookie[] =>
  document.cookie
    .split("; ")
    .filter(Boolean)
    .map((pair) => {
      const separator = pair.indexOf("=");
      return {
        name: pair.slice(0, separator),
        value: decode(pair.slice(separator + 1)),
      };
    });

const set = (name: string, value: string, options: CookieOptions = {}) => {
  const { path = "/", maxAge, expires, sameSite = "lax", secure } = options;

  const attributes = [
    `${name}=${encodeURIComponent(value)}`,
    `Path=${path}`,
    maxAge !== undefined && `Max-Age=${maxAge}`,
    expires && `Expires=${expires.toUTCString()}`,
    `SameSite=${sameSite}`,
    secure && "Secure",
  ].filter(Boolean);

  // biome-ignore lint/suspicious/noDocumentCookie: Cookie Store API needs Safari 18.4, we support 18.0
  document.cookie = attributes.join("; ");
};

export const cookies = {
  getAll,
  get: (name: string) => getAll().find((cookie) => cookie.name === name),
  has: (name: string) => getAll().some((cookie) => cookie.name === name),
  set,
  /** Pass the same `path` it was set with. */
  delete: (name: string, { path }: Pick<CookieOptions, "path"> = {}) =>
    set(name, "", { path, maxAge: 0 }),
};
