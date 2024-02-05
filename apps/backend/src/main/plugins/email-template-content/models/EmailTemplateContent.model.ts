import type { Language } from "@exiry/core/@types/languages.gql";
import { db } from "@exiry/core/models";
import { DataTypes, Model } from "sequelize";

export interface EmailTemplateContentAttributes {
  id: number;
  emailTemplateId: number;
  language: Language;
  subject: string;
  body: string;
  fromName?: string | null;
  isPlainText: boolean;
  __typename?: "EmailTemplateContentAttributes";
}

export interface EmailTemplateContentCreationAttributes {
  emailTemplateId: number;
  language: Language;
  subject: string;
  body: string;
  fromName?: string | null;
  isPlainText: boolean;
}

export interface EmailTemplateContentInstance
  extends Model<
      EmailTemplateContentAttributes,
      EmailTemplateContentCreationAttributes
    >,
    EmailTemplateContentAttributes {
  createdAt?: Date;
  updatedAt?: Date;
}

const EmailTemplateContent = db.define<EmailTemplateContentInstance>(
  "EmailTemplateContentContent",
  {
    id: {
      type: DataTypes.INTEGER({ decimals: 4 }).UNSIGNED,
      allowNull: false,
      primaryKey: true,
      autoIncrement: true,
    },
    emailTemplateId: {
      field: "email_template_id",
      type: DataTypes.INTEGER({ decimals: 3 }).UNSIGNED,
      allowNull: false,
    },
    language: {
      type: DataTypes.STRING(5),
      allowNull: false,
    },
    subject: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    body: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    fromName: {
      field: "from_name",
      type: DataTypes.STRING(100),
      allowNull: true,
    },
    isPlainText: {
      field: "is_plain_text",
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false,
    },

    __typename: {
      type: DataTypes.VIRTUAL,
      get: () => "EmailTemplateContent",
      set: () => {
        throw new Error("Do not try to set the `__typename` value!");
      },
    },
  },
  {
    tableName: "email_templates_contents",
  }
);

// gQL naming
export const gqlName = ["templateContents", "EmailTemplateContents"];

export default EmailTemplateContent;
