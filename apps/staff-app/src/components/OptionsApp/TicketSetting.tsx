import * as v from "@exiry/helpers/formValidators";
import { Button, Text, TextInput } from "@mantine/core";
import { useForm } from "@mantine/form";
import { showNotification } from "@mantine/notifications";
import { IconCheck } from "@tabler/icons-react";
import { useTranslation } from "next-i18next";
import { GroupComponentProps } from "pages/admin/options/[group]";
import { useOptionLabel } from "./helpers";
import { OptionInput, useOptionMutation } from "./queris";

export default function TicketSetting(props: GroupComponentProps) {
  const { options } = props;
  const { t } = useTranslation("options");
  const label = useOptionLabel();
  const [mutate, { loading }] = useOptionMutation();

  const form = useForm({
    initialValues: {
      "days-before-closing-unsigned-tickets":
        options.get("days-before-closing-unsigned-tickets") || "5",
      "estimation-tries": options.get("estimation-tries") || "2",
      "days-to-notify-customer": options.get("days-to-notify-customer") || "2",
    },
    validate: {
      "days-before-closing-unsigned-tickets": v.required,
      "estimation-tries": v.required,
      "days-to-notify-customer": v.required,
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
        type="number"
        min="-1"
        rightSection={
          <Text size="xs" color="dimmed" mr="xs">
            {t("units.day", { count: 2 })}
          </Text>
        }
        withAsterisk
        {...label("days-before-closing-unsigned-tickets")}
        {...form.getInputProps("days-before-closing-unsigned-tickets")}
      />

      <TextInput
        type="number"
        min="0"
        withAsterisk
        {...label("estimation-tries")}
        {...form.getInputProps("estimation-tries")}
      />
      <TextInput
        type="number"
        min="0"
        withAsterisk
        {...label("days-notify-contact-ticket-closing-by-cron")}
        {...form.getInputProps("days-to-notify-customer")}
      />
      <Button type="submit" loading={loading} className="mt-3 self-end">
        {t("common:save")}
      </Button>
    </form>
  );
}
