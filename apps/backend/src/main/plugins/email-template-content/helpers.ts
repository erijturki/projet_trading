import ExiryInternalError from "@exiry/core/errors/ExiryInternalError";
import { RequestedFieldsData } from "@exiry/core/utils/graphql.utils";
import { handleAttributes } from "@exiry/core/utils/sql.utils";
import { minify } from "html-minifier";
import sanitizeHTML from "sanitize-html";
import { Includeable } from "sequelize/types";
import {
  EmailTemplate,
  EmailTemplateCategory,
  EmailTemplateContent,
  EmailTemplateVariables,
} from "./models";
import type { TemplateContentInput } from "./schema.types";

interface TemplatesOptions {
  categoryId?: number;
  attributes?: RequestedFieldsData;
}

interface TemplateOptions {
  id: number;
  slug?: string;
  attributes?: RequestedFieldsData;
}

export async function getTemplates(options: TemplatesOptions) {
  const attributes = handleAttributes(options.attributes, EmailTemplate);
  const include: Includeable[] = [];
  if (options.attributes?.children?.category) {
    include.push({
      model: EmailTemplateCategory,
      as: "category",
      attributes: handleAttributes(
        options.attributes?.children?.category,
        EmailTemplateCategory
      ),
    });
  }
  if (options.attributes?.children?.contents) {
    include.push({
      model: EmailTemplateContent,
      as: "contents",
      attributes: handleAttributes(
        options.attributes?.children?.contents,
        EmailTemplateContent
      ),
    });
  }
  if (options.attributes?.children?.variables) {
    include.push({
      model: EmailTemplateVariables,
      as: "variables",
      attributes: handleAttributes(
        options.attributes?.children?.variables,
        EmailTemplateVariables
      ),
    });
  }
  return EmailTemplate.findAll({ include, attributes });
}

export async function getTemplate(options: TemplateOptions) {
  const include: Includeable[] = [];
  if (options.attributes?.children?.category) {
    include.push({
      model: EmailTemplateCategory,
      as: "category",
      attributes: handleAttributes(
        options.attributes?.children?.category,
        EmailTemplateCategory
      ),
    });
  }
  if (options.attributes?.children?.contents) {
    include.push({
      model: EmailTemplateContent,
      as: "contents",
      attributes: handleAttributes(
        options.attributes?.children?.contents,
        EmailTemplateContent
      ),
    });
  }
  if (options.attributes?.children?.variables) {
    include.push({
      model: EmailTemplateVariables,
      as: "variables",
      attributes: handleAttributes(
        options.attributes?.children?.variables,
        EmailTemplateVariables
      ),
    });
  }

  if (options.slug) {
    return EmailTemplate.findOne({
      include,
      where: { slug: options.slug },
      attributes: handleAttributes(options.attributes, EmailTemplate),
    });
  }

  return EmailTemplate.findByPk(options.id, {
    attributes: handleAttributes(options.attributes, EmailTemplate),
    include,
  });
}

export async function getCategories(attributes: RequestedFieldsData) {
  return EmailTemplateCategory.findAll({
    attributes: handleAttributes(attributes, EmailTemplateCategory),
  });
}

export async function toggleEmailTemplateStatus(
  slug: string
): Promise<boolean> {
  const template = await EmailTemplate.findOne({
    where: { slug },
    attributes: ["id", "isActive"],
  });
  if (!template) {
    throw new ExiryInternalError(
      `No EmailTemplate found with the slug ${slug}`,
      "NOT_FOUND"
    );
  }
  await template.update({ isActive: !template.isActive });
  return !template.isActive;
}

export async function handleContent(data: TemplateContentInput) {
  const { emailTemplateSlug, language } = data;
  const template = await EmailTemplate.findOne({
    attributes: ["id"],
    where: { slug: emailTemplateSlug },
  });

  if (!template) {
    throw new ExiryInternalError(
      `No template is found with slug ${emailTemplateSlug}`,
      "NOT_FOUND"
    );
  }

  const templateContent = await EmailTemplateContent.findOne({
    where: { emailTemplateId: template.id, language },
    attributes: [
      "id",
      "subject",
      "body",
      "fromName",
      "isPlainText",
      "emailTemplateId",
    ],
  });

  const isPlainText = data.isPlainText === true;
  let subject = data.subject.replace(/(<[^>]+>|\n|  )/g, "").trim();
  let fromName = data.fromName
    ? data.fromName.replace(/(<[^>]+>|\n|  )/g, "").trim()
    : null;

  let body: string = "";
  if (isPlainText) {
    // Remove all
    body = data.body.replace(/(<[^>]+>|\n|  )/g, "").trim();
  } else {
    body = minify(sanitizeHTML(data.body.replace(/  /g, "")), {
      processScripts: ["text/x-handlebars-template"],
    });
  }

  if (templateContent) {
    return templateContent.update({ subject, fromName, body, isPlainText });
  }

  return EmailTemplateContent.create({
    emailTemplateId: template.id,
    language,
    subject,
    fromName,
    body,
    isPlainText,
  });
}
