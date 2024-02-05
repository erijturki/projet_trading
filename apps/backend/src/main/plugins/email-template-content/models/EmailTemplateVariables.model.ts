import { db } from "@exiry/core/models";
import { DataTypes, Model } from "sequelize";

export interface EmailTemplateVariablesAttributes {
  id: number;
  name: string;
  description?: string | null;
  __typename?: "EmailTemplateVariablesAttributes";
}

export interface EmailTemplateVariablesCreationAttributes {
  name: string;
  description?: string | null;
}

export interface EmailTemplateVariablesInstance
  extends Model<
      EmailTemplateVariablesAttributes,
      EmailTemplateVariablesCreationAttributes
    >,
    EmailTemplateVariablesAttributes {
  createdAt?: Date;
  updatedAt?: Date;
}

const EmailTemplateVariables = db.define<EmailTemplateVariablesInstance>(
  "EmailTemplateVariables",
  {
    id: {
      type: DataTypes.INTEGER({ decimals: 4 }).UNSIGNED,
      allowNull: false,
      primaryKey: true,
      autoIncrement: true,
    },
    name: {
      type: DataTypes.STRING(60),
      allowNull: false,
    },
    description: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    __typename: {
      type: DataTypes.VIRTUAL,
      get: () => "EmailTemplateVariablesAttributes",
      set: () => {
        throw new Error("Do not try to set the `__typename` value!");
      },
    },
  },
  {
    tableName: "email_templates_variables",
  }
);

// gQL naming
export const gqlName = "EmailTemplateVariable";

export default EmailTemplateVariables;
