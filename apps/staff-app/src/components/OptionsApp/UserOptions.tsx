import { useQuery } from "@apollo/client";
import { gQlQuery } from "@app/components/AccessManagement/RolesWidget";
import * as v from "@exiry/helpers/formValidators";
import { Button, Checkbox, Select } from "@mantine/core";
import { useForm } from "@mantine/form";
import { showNotification } from "@mantine/notifications";
import { IconCheck } from "@tabler/icons-react";
import { useTranslation } from "next-i18next";
import { GroupComponentProps } from "pages/admin/options/[group]";
import { useOptionLabel } from "./helpers";
import { OptionInput, useOptionMutation } from "./queris";

export default function UserOptions(props: GroupComponentProps) {
  const { options } = props;
  const { t } = useTranslation("options");
  const label = useOptionLabel();
  const boolean = (str: string) => {
    if (str == "true") return true;
    else return false;
  };
  const int = (str: string) => {
    if (str == "true") return 1;
    else return 0;
  };
  const [mutate, { loading }] = useOptionMutation();
  // const sessionLifeSpan = options.get("session_lifespan").slice(0, -1);
  const form = useForm({
    initialValues: {
      default_role: options.get("default_role") || "1",
      customer_contact_default_role:
        options.get("customer_contact_default_role") || "1",

      use_email_validation: options.get("use_email_validation") || "0",
      require_email_validation_to_login:
        options.get("require_email_validation_to_login") || "0",
      ignore_not_found_email_on_forget_password:
        options.get("ignore_not_found_email_on_forget_password") || "0",
    },
    validate: {
      customer_contact_default_role: v.required,
      default_role: v.required,
    },
  });

  const { loading: load, data } = useQuery(gQlQuery);
  const rolesTable = [];
  const roles = (data && data.roles.nodes) || [];
  roles.map((role) => {
    rolesTable.push({ value: role.id, label: role.name });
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
      <Select
        data={rolesTable}
        withAsterisk
        disabled={load}
        {...label("default_role")}
        {...form.getInputProps("default_role")}
      />
      <Select
        data={rolesTable}
        withAsterisk
        disabled={load}
        {...label("customer_contact_default_role")}
        {...form.getInputProps("customer_contact_default_role")}
      />

      <Checkbox
        defaultChecked={boolean(options.get("use_email_validation"))}
        defaultValue={int(options.get("use_email_validation"))}
        {...label("use_email_validation")}
        {...form.getInputProps("use_email_validation")}
      />

      <Checkbox
        defaultChecked={boolean(
          options.get("require_email_validation_to_login")
        )}
        defaultValue={int(options.get("require_email_validation_to_login"))}
        {...label("require_email_validation_to_login")}
        {...form.getInputProps("require_email_validation_to_login")}
      />

      <Checkbox
        defaultChecked={boolean(
          options.get("ignore_not_found_email_on_forget_password")
        )}
        defaultValue={int(
          options.get("ignore_not_found_email_on_forget_password")
        )}
        {...label("ignore_not_found_email_on_forget_password")}
        {...form.getInputProps("ignore_not_found_email_on_forget_password")}
      />
      <Button type="submit" loading={loading} className="mt-3 self-end">
        {t("common:save")}
      </Button>
    </form>
  );
}
