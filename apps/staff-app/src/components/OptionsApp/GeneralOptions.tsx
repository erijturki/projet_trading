import * as v from "@exiry/helpers/formValidators";
import { Button, Select, Text, TextInput } from "@mantine/core";
import { useForm } from "@mantine/form";
import { showNotification } from "@mantine/notifications";
import { IconCheck } from "@tabler/icons-react";
import { useTranslation } from "next-i18next";
import { GroupComponentProps } from "pages/admin/options/[group]";
import { useOptionLabel } from "./helpers";
import { OptionInput, useOptionMutation } from "./queris";
export default function GeneralOptions(props: GroupComponentProps) {
  const { options } = props;
  const { t } = useTranslation("options");
  const label = useOptionLabel();

  const [mutate, { loading }] = useOptionMutation();
  const sessionLifeSpan = options.get("session_lifespan").slice(0, -1);
  const form = useForm({
    initialValues: {
      default_language: options.get("default_language") || "fr_FR",
      session_lifespan: sessionLifeSpan || "",
      reset_passkey_lifespan:
        (parseInt(options.get("reset_passkey_lifespan")) / 3600).toString() ||
        "",
    },
    validate: {
      default_language: v.required,
      session_lifespan: v.required,
      reset_passkey_lifespan: v.required,
    },
  });
  const Language = [
    { value: "fr_FR", label: t("common:french") },
    { value: "en_US", label: t("common:english") },
  ];

  const onSubmit = (model: typeof form.values) => {
    const data: OptionInput[] = [];
    for (const name of Object.keys(model)) {
      if (name === "reset_passkey_lifespan") {
        data.push({ name, value: (3600 * parseInt(model[name])).toString() });
      } else if (name === "session_lifespan") {
        data.push({ name, value: model[name].toString() + "d" });
      } else {
        data.push({ name, value: model[name].toString() });
      }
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
      <Select
        data={Language}
        withAsterisk
        {...label("default_language")}
        {...form.getInputProps("default_language")}
      />

      <TextInput
        type="number"
        min="0"
        rightSection={
          <Text size="xs" color="dimmed" mr="xl">
            {t("units.day", { count: 2 })}
          </Text>
        }
        withAsterisk
        {...label("session_lifespan")}
        {...form.getInputProps("session_lifespan")}
      />
      <TextInput
        type="number"
        min="0"
        withAsterisk
        rightSection={
          <Text size="xs" color="dimmed" mr="xs">
            {t("units.hour", { count: 2 })}
          </Text>
        }
        {...label("reset_passkey_lifespan")}
        {...form.getInputProps("reset_passkey_lifespan")}
      />
      <Button type="submit" loading={loading} className="mt-3 self-end">
        {t("common:save")}
      </Button>
    </form>
  );
}
