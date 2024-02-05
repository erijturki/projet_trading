import { getFormattedAddress, getOptions } from "@exiry/utils/options.utils";
import {
  EmailTemplate,
  EmailTemplateContent,
} from "@main/plugins/email-template-content/models";
import fs from "fs";
import Handlebars from "handlebars";
import nodemailer from "nodemailer";
import Mail from "nodemailer/lib/mailer";
import path from "path";
import { SendMailOptions } from "../@types/global";
import { Language } from "../@types/languages.gql";
import ExiryInternalError from "../errors/ExiryInternalError";
import { handleException } from "../utils/error.helper";

export async function emailService(): Promise<void> {
  // Initialize the services
  if (!global.services) global.services = {};

  logger.info(
    "Starting email services: " + config.email.host + ":" + config.email.port
  );
  // Create the mail transporter
  const mailConfig = {
    host: config.email.host,
    port: config.email.port,
    secure: config.email.secure,
    auth: {
      user: config.email.username,
      pass: config.email.password,
    },
  };

  const transporter = nodemailer.createTransport(mailConfig);

  // Verify the transport connection
  const verify = await transporter.verify();
  if (!verify) {
    throw new Error("Email transporter");
  }

  const [defaultAddress, defaultSenderName, subjectPrefix, defaultLanguage] =
    await getOptions(
      "email_default_address",
      "email_default_sender_name",
      "email_subject_prefix",
      "default_language"
    );

  // Register the helpers
  Handlebars.registerHelper("currentYear", () => new Date().getFullYear());

  // Register partials
  try {
    registerPartial("header", "header.hbs");
    registerPartial("footer", "footer.hbs");
  } catch (error) {
    handleException(error);
  }

  // Utilities
  const _subject = (subject: string) => {
    if (!subject) return "No subject";
    const prefix = subjectPrefix ? subjectPrefix + " | " : "";
    return prefix + subject;
  };

  // Add global vars
  const globalVariables = await getGlobalVariables();

  const send = async (email: SendMailOptions) => {
    if (!email.template) {
      throw new Error("email.send: template is required");
    }

    // Get the template
    const template = await EmailTemplate.findOne({
      attributes: ["id", "isActive"],
      where: { slug: email.template },
    });

    // If the template is not active, do not proceed
    if (!template?.isActive) {
      return;
    }

    // Language
    const language = email.language || defaultLanguage || Language.FrFr;

    // Get the content
    const content = await EmailTemplateContent.findOne({
      attributes: ["subject", "body", "fromName", "isPlainText"],
      where: { emailTemplateId: template.id, language },
    });

    if (!content?.body) {
      const error = new Error(
        `Content body is not found for template ID ${template.id} and language: ${language}.`
      );
      handleException(error);
      throw error;
    }

    // Handle
    const context = email.context || {};

    function handleSubjectVariables(subject: string) {
      // pattern to much variables from the email template's subject, of format {{str}}
      return subject.match(/[^{\{]+(?=}\})/gi);
    }

    let newSubject = content.subject;
    let subjectVars: string[] | null = handleSubjectVariables(content.subject);
    if (subjectVars) {
      for (let el of subjectVars) {
        if (newSubject.includes(`{{${el}}}`)) {
          newSubject = newSubject.replace(`{{${el}}}`, context[el]);
        }
      }
    } else {
      content.subject;
    }

    // Render the HBS template
    const hbsTemplate = Handlebars.compile(
      `{{> header }} ${content.body} {{> footer }}`
    );
    const hbsSubject = !subjectVars
      ? Handlebars.compile(content.subject)
      : Handlebars.compile(newSubject);

    const subject = hbsSubject({ ...globalVariables, ...context });
    const html = hbsTemplate({
      emailSubject: subject,
      ...globalVariables,
      ...context,
    });

    const senderName = email.from || content?.fromName || defaultSenderName;

    const options = {
      ...email,
      from: `${senderName} <${defaultAddress}>`,
      to: email.to,
      subject: _subject(subject),
      html,
    };

    logger.info("Sending email to: " + email.to);
    logger.info(JSON.stringify({ ...options, html: "..." }));

    const sending = await transporter
      .sendMail(options)
      .catch((error) => logger.error(error));

    logger.info(JSON.stringify(sending));

    return sending;
  };

  const renderEmailTemplate = async (email: SendMailOptions) => {
    if (!email.template) {
      throw new ExiryInternalError("Template is not found", "NOT_FOUND");
    }

    // Get the template
    const template = await EmailTemplate.findOne({
      attributes: ["id", "isActive"],
      where: { slug: email.template },
    });

    if (!template) {
      throw new ExiryInternalError("Template is not found", "NOT_FOUND");
    }

    // Language
    const language = email.language || defaultLanguage || "en_US";

    // Get the content
    const content = await EmailTemplateContent.findOne({
      attributes: ["subject", "body", "fromName", "isPlainText"],
      where: { emailTemplateId: template.id, language },
    });

    if (!content?.body) {
      const error = new ExiryInternalError(
        `Content body is not found for template ${email.template} and language: ${language}.`,
        "NO_EMAIL_TEMPLATE_FOR_LANGUAGE"
      );
      throw error;
    }

    // Render the HBS template
    const hbsTemplate = Handlebars.compile(
      `{{> header }} ${content.body} {{> footer }}`
    );
    const hbsSubject = Handlebars.compile(content.subject);
    const context = email.context || {};
    const subject = hbsSubject({ ...globalVariables, ...context });

    const html = hbsTemplate({ subject, ...globalVariables, ...context });

    const options = {
      ...email,
      from: email.from || defaultAddress,
      to: email.to,
      subject: _subject(subject),
      html,
    };

    const defaultSender = defaultSenderName + " <" + defaultAddress + ">";

    return {
      ...options,
      from: options.from || defaultSender,
    } as Mail.Options;
  };

  global.services.email = {
    transporter,
    send,
    render: renderEmailTemplate,
  };

  logger.info("Mail service: OK.");
  console.log();
}

export async function getGlobalVariables(withDescription = false) {
  const [platformSupportEmail, platformDefaultSignature] = await getOptions(
    "platform_support_email",
    "platform_default_signature"
  );
  const variables = {
    platformName: config.project.name,
    frontendStaff: config.urls.frontendStaff,
    frontendCustomer: config.urls.frontendCustomer,
    serverUrl: config.urls.server,
    platformSupportEmail: platformSupportEmail || "",
    platformDefaultSignature: platformDefaultSignature || "",
    postalAddress: await getFormattedAddress(),
    logoUrl: config.project.logo.url,
    logoLink: config.project.logo.url || "",
    logoImgAlt: config.project.logo.alt || "",
    logoHeight: (config.project.logo.height || "auto").toString(),
    logoWidth: (config.project.logo.width || "auto").toString(),
  };

  if (withDescription) {
    const descriptions: typeof variables = {
      platformName: "The Platform name, most of time, company name",
      frontendStaff: "The public url of the staff platform",
      frontendCustomer: "The public url of the customer platform",
      serverUrl: "The server URL",
      platformSupportEmail: "Support address email",
      platformDefaultSignature: "Default email signature",
      postalAddress: "Your business postal address",
      logoUrl: "Your logo URL",
      logoLink: "On logo click link in emails",
      logoImgAlt: "Logo alternative text, most of the time the company name",
      logoHeight: "Logo image height",
      logoWidth: "Logo image width",
    };

    const data = [];
    for (const key in variables) {
      data.push({
        name: `{{${key}}}`,
        value: variables[key as keyof typeof variables],
        description: descriptions[key as keyof typeof descriptions],
      });
    }
    return data;
  }

  return variables;
}

function registerPartial(name: string, file: string) {
  const layoutsDir = path.join(
    __dirname,
    "../../../",
    "assets/templates/emails/partials"
  );
  const data = fs.readFileSync(path.join(layoutsDir + "/" + file));
  Handlebars.registerPartial(name, data.toString("utf8"));
}
