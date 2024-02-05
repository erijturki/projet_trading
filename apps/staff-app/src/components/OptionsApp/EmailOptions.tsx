import ExiryRichTextEditor from "@exiry/components/form/RichTextEditor";
import * as v from "@exiry/helpers/formValidators";
import { Button, Text, TextInput } from "@mantine/core";
import { isEmail, useForm } from "@mantine/form";
import { showNotification } from "@mantine/notifications";
import { IconCheck } from "@tabler/icons-react";
import { useTranslation } from "next-i18next";
import { GroupComponentProps } from "pages/admin/options/[group]";
import { useOptionLabel } from "./helpers";
import { OptionInput, useOptionMutation } from "./queris";

export default function EmailOptions(props: GroupComponentProps) {
  const { options } = props;
  const { t } = useTranslation("options");
  const label = useOptionLabel();

  const [mutate, { loading }] = useOptionMutation();

  const form = useForm({
    initialValues: {
      email_default_address: options.get("email_default_address") || "",
      email_default_sender_name: options.get("email_default_sender_name") || "",
      email_subject_prefix: options.get("email_subject_prefix") || "",
      platform_support_email: options.get("platform_support_email") || "",
      platform_default_signature:
        options.get("platform_default_signature") || "",
    },
    validate: {
      email_default_address: v.required && isEmail("Invalid email"),
      email_default_sender_name: v.required,
      email_subject_prefix: v.required,
      platform_support_email: v.required && isEmail("Invalid email"),
      platform_default_signature: v.required,
    },
  });
  const onSubmit = (model: typeof form.values) => {
    const data: OptionInput[] = [];
    for (const name of Object.keys(model)) {
      data.push({ name, value: model[name].toString() });
    }
    let variant = "success";
    mutate({ variables: { data } })
      .catch((error) => {
        variant = "error";
        if (process.env.NODE_ENV !== "production") {
          console.error(error);
        }
      })
      .finally(() => {
        const message = t(`${variant}.save`);
        const ok = variant === "success";
        showNotification({
          color: ok ? "teal" : "red",
          title: ok ? t("common:success") : t("common:error"),
          message: message,
          icon: <IconCheck size={16} />,
        });
      });
  };

  return (
    <form
      onSubmit={form.onSubmit(onSubmit)}
      className="flex flex-col gap-1 lg:max-w-2xl"
    >
      <TextInput
        withAsterisk
        {...label("email_default_address")}
        {...form.getInputProps("email_default_address")}
      />
      <TextInput
        withAsterisk
        {...label("email_default_sender_name")}
        {...form.getInputProps("email_default_sender_name")}
      />
      <TextInput
        withAsterisk
        {...label("email_subject_prefix")}
        {...form.getInputProps("email_subject_prefix")}
      />
      <TextInput
        withAsterisk
        {...label("platform_support_email")}
        {...form.getInputProps("platform_support_email")}
      />
      <Text size={13.5} className="font-bold">
        {t("i.platform_default_signature")}
      </Text>
      <ExiryRichTextEditor
        label={t("support:writeMessage")}
        {...form.getInputProps("platform_default_signature")}
      />

      <Button type="submit" loading={loading} className="mt-3 self-end">
        {t("common:save")}
      </Button>
    </form>
  );
}
