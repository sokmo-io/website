import type { MDXContent } from "mdx/types";
import type { IconName } from "~/components/icons";
import * as acceptableUse from "./acceptable-use.mdx";
import * as cookies from "./cookies.mdx";
import * as dataRights from "./data-rights.mdx";
import * as privacy from "./privacy.mdx";
import * as privacyMs from "./privacy-ms.mdx";
import * as security from "./security.mdx";
import * as terms from "./terms.mdx";

interface PolicyModule {
  frontmatter: { title: string; description: string; updated: string };
  headings: { label: string; id: string; level: string }[];
  default: MDXContent;
}

const policy = (module: unknown, path: string, icon: IconName, file: string) => {
  const { frontmatter, headings, default: Content } = module as PolicyModule;
  return { ...frontmatter, headings, Content, path, icon, file };
};

export const policies = [
  policy(privacy, "/privacy", "lock", "privacy.mdx"),
  policy(cookies, "/cookies", "database", "cookies.mdx"),
  policy(dataRights, "/data-rights", "user", "data-rights.mdx"),
  policy(terms, "/terms", "file", "terms.mdx"),
  policy(acceptableUse, "/acceptable-use", "check", "acceptable-use.mdx"),
  policy(security, "/security", "shield", "security.mdx"),
];
export const malay = policy(privacyMs, "/privacy/ms", "lock", "privacy-ms.mdx");
