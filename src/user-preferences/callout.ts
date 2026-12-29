import { oneOf } from "@/user-preferences";

/** Comes back after 30 days: it's a reminder. */
export const ukraineCallout = oneOf("ukraine-callout", ["closed"], {
  maxAge: 60 * 60 * 24 * 30,
});
