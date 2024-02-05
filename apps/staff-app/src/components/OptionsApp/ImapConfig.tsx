import * as v from "@exiry/helpers/formValidators";
import { Button, TextInput } from "@mantine/core";
import { isEmail, useForm } from "@mantine/form";
import { showNotification } from "@mantine/notifications";
import { IconCheck } from "@tabler/icons-react";
import { useTranslation } from "next-i18next";
import { GroupComponentProps } from "pages/admin/options/[group]";
import { useOptionLabel } from "./helpers";
import { OptionInput, useOptionMutation } from "./queris";

export default function ImapConfig(props: GroupComponentProps) {
  const { options } = props;
  const { t } = useTranslation("options");
  const label = useOptionLabel();
  const [mutate, { loading }] = useOptionMutation();

  const form = useForm({
    initialValues: {
      imap_user: options.get("imap_user") || "",
      imap_password: options.get("imap_password") || "",
      imap_host: options.get("imap_host") || "",
      imap_port: options.get("imap_port") || "",

      validate: {
        imap_user: v.required && isEmail("Invalid email"),
        imap_password: v.required,
        imap_host: v.required,
        imap_port: v.required,
      },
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
        {...label("imap_user")}
        {...form.getInputProps("imap_user")}
      />
      <TextInput
        withAsterisk
        {...label("imap_password")}
        {...form.getInputProps("imap_password")}
      />
      <TextInput
        withAsterisk
        {...label("imap_host")}
        {...form.getInputProps("imap_host")}
      />
      <TextInput
        withAsterisk
        {...label("imap_port")}
        {...form.getInputProps("imap_port")}
      />

      <Button type="submit" loading={loading} className="mt-3 self-end">
        {t("common:save")}
      </Button>
    </form>
  );
}
