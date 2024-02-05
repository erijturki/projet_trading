import { db } from "@exiry/core/models";
import { DataTypes, Model } from "sequelize";

export interface EmailTemplateCategoryAttributes {
  id: number;
  name: string;
  __typename?: "EmailTemplateCategory";
}

export interface EmailTemplateCategoryCreationAttributes {
  name: string;
}

export interface EmailTemplateCategoryInstance
  extends Model<
      EmailTemplateCategoryAttributes,
      EmailTemplateCategoryCreationAttributes
    >,
    EmailTemplateCategoryAttributes {
  createdAt?: Date;
  updatedAt?: Date;
}

const EmailTemplateCategory = db.define<EmailTemplateCategoryInstance>(
  "EmailTemplateCategory",
  {
    id: {
      type: DataTypes.INTEGER({ decimals: 2 }).UNSIGNED,
      allowNull: false,
      primaryKey: true,
      autoIncrement: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    __typename: {
      type: DataTypes.VIRTUAL,
      get: () => "EmailTemplateCategory",
      set: () => {
        throw new Error("Do not try to set the `__typename` value!");
      },
    },
  },
  {
    tableName: "email_templates_categories",
  }
);

export default EmailTemplateCategory;
