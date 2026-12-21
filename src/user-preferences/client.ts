import "client-only";

import { cookies } from "@/utils/cookies";

import { COOKIE_OPTIONS, type Preference } from ".";

export const getPreference = <T>(preference: Preference<T>) =>
  preference.parse(cookies.get(preference.name)?.value);

export const setPreference = <T>(preference: Preference<T>, value: T) => {
  try {
    cookies.set(preference.name, preference.serialize(value), COOKIE_OPTIONS);
  } catch {
    // silent
  }
};
