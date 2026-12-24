import "client-only";

import { cookies } from "@/utils/cookies";

import { COOKIE_OPTIONS, type Preference } from ".";

export const getPreference = <T>(preference: Preference<T>) =>
  preference.parse(cookies.get(preference.name)?.value);

export const setPreference = <T>(preference: Preference<T>, value: T) => {
  try {
    cookies.set(preference.name, preference.serialize(value), COOKIE_OPTIONS);
  } catch (error) {
    // the page already shows the new value, but the server keeps the old one
    if (process.env.NODE_ENV !== "production") {
      console.warn(`Couldn't save the "${preference.name}" preference`, error);
    }
  }
};
