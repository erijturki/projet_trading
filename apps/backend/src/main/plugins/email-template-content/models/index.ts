import { db } from "@exiry/core/models";
import EmailTemplate from "./EmailTemplate.model";
import EmailTemplateCategory from "./EmailTemplateCategory.model";
import EmailTemplateContent from "./EmailTemplateContent.model";
import EmailTemplateVariables from "./EmailTemplateVariables.model";

const EmailTemplatesVariablesLink = db.define(
  "EmailTemplatesVariables",
  {},
  { tableName: "email_templates_variables_links" }
);

EmailTemplate.belongsTo(EmailTemplateCategory, {
  as: "category",
  foreignKey: "categoryId",
});

EmailTemplate.hasMany(EmailTemplateContent, {
  as: "contents",
  foreignKey: "emailTemplateId",
});

EmailTemplate.belongsToMany(EmailTemplateVariables, {
  as: "variables",
  through: EmailTemplatesVariablesLink,
});

EmailTemplateCategory.hasMany(EmailTemplate, {
  as: "templates",
  foreignKey: "categoryId",
});

EmailTemplateContent.belongsTo(EmailTemplate, {
  foreignKey: "emailTemplateId",
});

EmailTemplateVariables.belongsToMany(EmailTemplate, {
  as: "variables",
  through: EmailTemplatesVariablesLink,
});

export {
  EmailTemplate,
  EmailTemplateCategory,
  EmailTemplateContent,
  EmailTemplateVariables,
  EmailTemplatesVariablesLink,
};
