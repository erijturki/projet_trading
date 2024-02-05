import { gql, useMutation } from "@apollo/client";
import ExiryRichTextEditor from "@exiry/components/form/RichTextEditor";
import * as v from "@exiry/helpers/formValidators";
import { Button, Checkbox, Loader, TextInput } from "@mantine/core";
import { useForm } from "@mantine/form";
import { showNotification } from "@mantine/notifications";
import { IconCheck, IconEye } from "@tabler/icons-react";
import { useTranslation } from "next-i18next";
import { useEffect } from "react";
import { Content } from "./Template";

const EMAIL_TEMPLATE_mutation = gql`
  mutation EmailTemplateContent($data: TemplateContentInput!) {
    emailTemplateContent(data: $data) {
      id
      body
      isPlainText
      language
      subject
      fromName
    }
  }
`;

interface Props {
  content: Content;
  language: string;
  templateSlug: string;
}

interface FormModel {
  fromName: string;
  subject: string;
  isPlainText: boolean;
  body: string;
}

const baseUrl = (process.env.NEXT_PUBLIC_GQL_API_URL || "").replace(
  "/graphql",
  ""
);

function TemplateContentForm(props: Props) {
  const { t } = useTranslation("emails");
  const { content, language, templateSlug } = props;

  const form = useForm({
    initialValues: {
      subject: "",
      fromName: "",
      isPlainText: false,
      body: "",
    },
    validate: {
      subject: v.required,
      body: v.required,
    },
  });

  useEffect(() => {
    if (!content) return;
    form.setValues({
      subject: content.subject,
      fromName: content.fromName,
      isPlainText: content.isPlainText,
      body: content.body,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [content]);

  const [exec, { loading }] = useMutation(EMAIL_TEMPLATE_mutation);

  let variant = "success";
  const handleSubmit = (model: FormModel) => {
    exec({
      variables: {
        data: {
          ...model,
          language,
          emailTemplateSlug: templateSlug,
        },
      },
    })
      .catch(() => {
        variant = "error";
      })
      .finally(() => {
        const ok = variant === "success";
        showNotification({
          color: ok ? "teal" : "red",
          title: ok ? t("common:success") : t("common:error"),
          message: t(`${variant}.saving_content`),
          icon: <IconCheck size={16} />,
        });
      });
  };

  const handlePreview = () => {
    const previewUrl = new URL(
      `/api/v1/email-template-content/preview/${templateSlug}/${language}`,
      baseUrl
    );
    window.open(previewUrl, "_blank");
  };

  return (
    <form
      onSubmit={form.onSubmit(handleSubmit)}
      className="grid grid-cols-2 items-center px-3 py-1"
    >
      <TextInput
        disabled={loading}
        label={t("subject")}
        {...form.getInputProps("subject")}
        className="col-span-2"
      />
      <TextInput
        disabled={loading}
        label={t("from_name")}
        {...form.getInputProps("fromName")}
      />
      <Checkbox
        disabled={loading}
        className="mt-5 ml-6"
        label={t("isPlainText")}
        {...form.getInputProps("isPlainText", { type: "checkbox" })}
      />
      <div className="col-span-2">
        {form.values.isPlainText ? (
          <TextInput
            label={t("body")}
            required
            name="body"
            {...form.getInputProps("body")}
            // value={content?.body || ""}
            disabled={loading}
          />
        ) : (
          <ExiryRichTextEditor
            required
            label={t("body")}
            {...form.getInputProps("body")}
          />
        )}
      </div>
      <div className="flex mt-1 gap-1 items-end justify-end col-span-2">
        <Button
          onClick={handlePreview}
          variant="light"
          leftIcon={<IconEye size="1.2rem" />}
          disabled={loading}
        >
          {t("translation:preview")}
        </Button>
        <Button disabled={loading} type="submit">
          {loading && <Loader className="mr-7" size={15} />}
          {t(`translation:${content ? "save" : "create"}`)}
        </Button>
      </div>
    </form>
  );
}

export default TemplateContentForm;
