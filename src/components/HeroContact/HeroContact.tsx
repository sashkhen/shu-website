"use client";

import clsx from "clsx";
import type { DivProps } from "react-html-props";
import { FormattedMessage } from "react-intl";

import data from "@/constants/data.json";
import useEmailLink from "@/hooks/useEmailLink";

import { TextContainer } from "../TextContainer";
import { Typography } from "../Typography";
import styles from "./HeroContact.module.scss";

type BaseProps = Omit<DivProps, "data-testid" | "ref">;

export type HeroContactProps = BaseProps & {};

const HeroContact: React.FC<HeroContactProps> = ({ className, ...props }) => {
  const emailLink = useEmailLink(data.contact.email);

  return (
    <div className={clsx(styles.root, className)} {...props}>
      <Typography.H2>
        <FormattedMessage id="contact.title" />
      </Typography.H2>
      <TextContainer>
        <Typography.P>
          <FormattedMessage id="contact.subtitle" />
        </Typography.P>
        <Typography.P>
          <FormattedMessage
            id="contact.text"
            values={{
              email: (
                <a key="email" href={emailLink} target="_blank" rel="noopener">
                  {data.contact.email}
                </a>
              ),
              github: (
                <a
                  key="github"
                  href={data.contact.github}
                  target="_blank"
                  rel="noopener"
                >
                  github
                </a>
              ),
              codepen: (
                <a
                  key="codepen"
                  href={data.contact.codepen}
                  target="_blank"
                  rel="noopener"
                >
                  codepen
                </a>
              ),
              username: <b key="username">@{data.contact.username}</b>,
              cv: (
                <a
                  key="cv"
                  href={data.contact.cv}
                  target="_blank"
                  rel="noopener"
                >
                  resume
                </a>
              ),
            }}
          />
        </Typography.P>
      </TextContainer>
    </div>
  );
};

export default HeroContact;
