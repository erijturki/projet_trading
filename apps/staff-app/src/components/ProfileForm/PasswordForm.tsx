import { gql, useMutation } from "@apollo/client";
import { Button, PasswordInput, Title } from "@mantine/core";
import { useForm } from "@mantine/form";
import { showNotification } from "@mantine/notifications";
import { IconCheck, IconLock } from "@tabler/icons-react";
import clsx from "clsx";
import { useTranslation } from "next-i18next";

const CHANGE_PASSWORD = gql`
  mutation UpdateMyPassword($oldPassword: String!, $newPassword: String!) {
    updateMyPassword(oldPassword: $oldPassword, newPassword: $newPassword)
  }
`;

interface Props {
  className?: string;
}

export default function PasswordForm(props: Props) {
  const { t } = useTranslation("auth");

  const [changePassword, { loading }] = useMutation(CHANGE_PASSWORD);

  const required = (value: string) =>
    !value || value.length < 2 ? `${t("common:required_input")}` : null;

  const form = useForm({
    initialValues: {
      oldPassword: "",
      newPassword: "",
      confirmPassword: "",
    },

    validate: {
      confirmPassword: (value: string, values) =>
        value !== values.newPassword
          ? t("invalid_passwords")
          : value.length < 8
          ? t("min_length_password")
          : /(?=.*?[#?!@$%^&*-])/.test(value)
          ? null
          : t("special_character_password"),

      newPassword: (value: string) =>
        value.length < 8
          ? t("min_length_password")
          : /(?=.*?[#?!@$%^&*-])/.test(value)
          ? null
          : t("special_character_password"),

      oldPassword: required,
    },
  });

  const updateMyInfo = (data: typeof form.values) => {
    let isOk = true;
    changePassword({
      variables: {
        oldPassword: data.oldPassword,
        newPassword: data.newPassword,
      },
    })
      .catch((error) => {
        if (process.env.NODE_ENV !== "production") {
          console.error(error);
        }
        isOk = false;
      })
      .finally(() => {
        showNotification({
          color: isOk ? "teal" : "red",
          title: isOk ? t("common:success") : t("common:error"),
          message: isOk
            ? t("success_update_password")
            : t("error_update_password"),
          icon: <IconCheck size={16} />,
          autoClose: false,
        });
      });
  };

  return (
    <form
      onSubmit={form.onSubmit((data) => updateMyInfo(data))}
      className={clsx("flex flex-col gap-2 lg:max-w-2xl", props.className)}
    >
      <Title order={2} className="mb-2">
        {t("update_password")}
      </Title>

      <PasswordInput
        label={t("old_password")}
        aria-label={t("old_password")}
        icon={<IconLock size={16} />}
        withAsterisk
        autoComplete="current-password"
        {...form.getInputProps("oldPassword")}
      />
      <PasswordInput
        label={t("new_password")}
        aria-label={t("new_password")}
        icon={<IconLock size={16} />}
        withAsterisk
        autoComplete="new-password"
        {...form.getInputProps("newPassword")}
      />

      <PasswordInput
        label={t("confirm_new_password")}
        aria-label={t("confirm_new_password")}
        icon={<IconLock size={16} />}
        withAsterisk
        autoComplete="new-password"
        className="mt-0"
        {...form.getInputProps("confirmPassword")}
      />

      <Button type="submit" loading={loading} className="mt-2 self-start">
        {t("common:save")}
      </Button>
    </form>
  );
}
