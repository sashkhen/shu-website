/**
 * User preferences: small choices (theme, …) kept in cookies.
 *
 * - presentation-only ones (theme) are applied by an inline <head> script
 *   before first paint, so pages stay static (see theme/ThemeScript)
 * - can be read on the server (`./server`), but reading cookies while
 *   rendering makes the route dynamic: only for what must be server-rendered
 * - written on the client for instant updates without a server round trip
 *   (`./client`), or from a Server Action (`./server`)
 *
 * A preference names its cookie and how to (de)serialize its value. Cookies
 * are user input, so `parse` validates and returns undefined for anything else.
 */
export type Preference<T> = {
  name: string;
  parse: (raw: string | undefined) => T | undefined;
  serialize: (value: T) => string;
};

export const COOKIE_OPTIONS = {
  path: "/",
  maxAge: 60 * 60 * 24 * 365,
  sameSite: "lax",
} as const;

/** A preference that is one of a fixed set of strings. */
export const oneOf = <const T extends string>(
  name: string,
  values: readonly T[]
): Preference<T> => ({
  name,
  parse: (raw) => values.find((value) => value === raw),
  serialize: (value) => value,
});

/** Reads a preference from submitted form data – the field name is the cookie name. */
export const fromFormData = <T>(preference: Preference<T>, data: FormData) => {
  const raw = data.get(preference.name);
  return preference.parse(typeof raw === "string" ? raw : undefined);
};
