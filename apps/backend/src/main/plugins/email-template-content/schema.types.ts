import type { Maybe, Scalars } from "@exiry/core/@types/graphql";
import type { Language } from "@exiry/core/@types/languages.gql";

export type EmailTemplate = {
  __typename?: "EmailTemplate";
  id: Scalars["ID"];
  slug: Scalars["String"];
  isActive: Scalars["Boolean"];
  variables: Array<Maybe<EmailTemplateVariable>>;
  category: EmailTemplateCategory;
  contents: Array<Maybe<EmailTemplateContent>>;
};

export type EmailTemplateContent = {
  __typename?: "EmailTemplateContent";
  id: Scalars["ID"];
  language: Language;
  subject: Scalars["String"];
  body: Scalars["String"];
  fromName?: Maybe<Scalars["String"]>;
  isPlainText?: Maybe<Scalars["Boolean"]>;
};

export type EmailTemplateCategory = {
  __typename?: "EmailTemplateCategory";
  id: Scalars["ID"];
  name: Scalars["String"];
};

export type EmailTemplateVariable = {
  __typename?: "EmailTemplateVariable";
  name: Scalars["String"];
  description?: Maybe<Scalars["String"]>;
};

export type TemplateContentInput = {
  language: Language;
  emailTemplateSlug: Scalars["String"];
  subject: Scalars["String"];
  body: Scalars["String"];
  fromName?: Maybe<Scalars["String"]>;
  isPlainText?: Maybe<Scalars["Boolean"]>;
};

export type QueryEmailTemplatesArgs = {
  categoryId?: Maybe<Scalars["ID"]>;
};

export type QueryEmailTemplateArgs = {
  id: Scalars["ID"];
};

export type MutationToggleEmailTemplateStatusArgs = {
  templateSlug: Scalars["String"];
};

export type MutationEmailTemplateContentArgs = {
  data: TemplateContentInput;
};
