import { db } from "@exiry/core/models";
import { DataTypes, Model } from "sequelize";
import { EmailTemplateContentInstance } from "./EmailTemplateContent.model";

export interface EmailTemplateAttributes {
  id: number;
  slug: string;
  isActive: boolean;
  categoryId: number;
  __typename?: "EmailTemplate";
}

export interface EmailTemplateCreationAttributes {
  slug: string;
  isActive: boolean;
  categoryId: number;
}

export interface EmailTemplateInstance
  extends Model<EmailTemplateAttributes, EmailTemplateCreationAttributes>,
    EmailTemplateAttributes {
  contents?: EmailTemplateContentInstance[];
  createdAt?: Date;
  updatedAt?: Date;
}

const EmailTemplate = db.define<EmailTemplateInstance>(
  "EmailTemplate",
  {
    id: {
      type: DataTypes.INTEGER({ decimals: 3 }).UNSIGNED,
      allowNull: false,
      primaryKey: true,
      autoIncrement: true,
      unique: true,
    },
    slug: {
      type: DataTypes.STRING(120),
      allowNull: false,
      unique: true,
    },
    isActive: {
      field: "is_active",
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: true,
    },
    categoryId: {
      field: "category_id",
      type: DataTypes.INTEGER({ decimals: 2 }).UNSIGNED,
      allowNull: false,
    },
    __typename: {
      type: DataTypes.VIRTUAL,
      get: () => "EmailTemplate",
      set: () => {
        throw new Error("Do not try to set the `__typename` value!");
      },
    },
  },
  {
    tableName: "email_templates",
  }
);

export default EmailTemplate;
