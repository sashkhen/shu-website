"use client";

import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";
import { useIntl } from "react-intl";

import ShuIcon from "@/icons/ShuIcon";

export type LogoLinkProps = Omit<ComponentPropsWithoutRef<typeof Link>, "href">;

/** The logo, linking home. The logo itself is decorative, the link has the name. */
const LogoLink: React.FC<LogoLinkProps> = (props) => {
  const intl = useIntl();

  return (
    <Link
      href="/"
      aria-label={intl.formatMessage({ id: "navLinks.logo" })}
      {...props}
    >
      <ShuIcon size="2rem" />
    </Link>
  );
};

export default LogoLink;
