import "server-only";

import { cookies } from "next/headers";

import { COOKIE_OPTIONS, type Preference } from ".";

export const getPreference = async <T>(preference: Preference<T>) =>
  preference.parse((await cookies()).get(preference.name)?.value);

/** Server Actions and Route Handlers only – cookies can't be set while rendering. */
export const setPreference = async <T>(preference: Preference<T>, value: T) => {
  (await cookies()).set(
    preference.name,
    preference.serialize(value),
    COOKIE_OPTIONS
  );
};
