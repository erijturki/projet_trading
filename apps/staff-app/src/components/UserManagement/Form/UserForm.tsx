/* eslint-disable @typescript-eslint/no-explicit-any */
import { ApolloError, gql, useMutation, useQuery } from "@apollo/client";
import { password, phoneNumber } from "@exiry/helpers/formValidators";
import { Button, PasswordInput, Select, TextInput } from "@mantine/core";
import { useForm, zodResolver } from "@mantine/form";
import { showNotification } from "@mantine/notifications";
import { IconCheck } from "@tabler/icons-react";
import { i18n, useTranslation } from "next-i18next";
import { z } from "zod";

const schema = (isNew: boolean) => {
  return z.object({
    firstName: z.string().min(2, { message: i18n.t("required_input") }),
    lastName: z.string().min(2, { message: i18n.t("required_input") }),
    email: z.string().email({ message: i18n.t("invalid_email") }),
    password: password(isNew),
    roleId: z.string().min(1, { message: i18n.t("required_input") }),
    phoneNumber: phoneNumber(false),
  });
};

export const USER_MUTATION = gql`
  mutation CreateUser(
    $isNew: Boolean!
    $createInput: CreateUserInput!
    $updateInput: UserInput!
  ) {
    createUser(data: $createInput) @include(if: $isNew) {
      id
    }
    updateUser(data: $updateInput) @skip(if: $isNew) {
      id
    }
  }
`;
const ROLE_BU_QUERY = gql`
  query Nodes {
    roles {
      nodes {
        ... on Role {
          id
          name
          isDisabled
        }
      }
    }
  }
`;
interface Props {
  user?: any;
  userId?: number;
  cancel?: () => void;
}

export default function UserForm(props: Props) {
  const { user, cancel } = props;
  const { t } = useTranslation("user");
  const isNew = !user;
  const { data: gqlData } = useQuery(ROLE_BU_QUERY);
  const roles = [];
  gqlData?.roles?.nodes.map((role) => {
    roles.push({
      label: role.name,
      value: role.id,
      disabled: role.isDisabled,
    });
  });

  const [mutate, { loading }] = useMutation(USER_MUTATION);
  const form = useForm({
    initialValues: {
      id: user?.id || "",
      firstName: user?.firstName || "",
      lastName: user?.lastName || "",
      email: user?.email
        ? user?.email
        : user?.archivedEmail
          ? user?.archivedEmail
          : "",
      title: user?.title || "",
      phoneNumber: user?.phoneNumber || "",
      password: user?.password || "",
      roleId: user?.role?.id || "",
    },

    validate: zodResolver(schema(isNew)),
  });
  function handleSubmit(model: any) {
    const creationData = {
      ...model,
      roleId: parseInt(model.roleId),
      id: undefined,
    };
    const updateData = {
      ...model,
      roleId: parseInt(model.roleId),
      id: model.id,
    };
    let variant = "success";
    mutate({
      variables: {
        isNew,
        createInput: creationData,
        updateInput: updateData,
      },
    })
      .then(() => {
        if (typeof cancel === "function") cancel();
      })
      .catch((error) => {
        variant = "error";
        if (error instanceof ApolloError) {
          const code = error.graphQLErrors[0]?.extensions?.code;
          if (code === "EMAIL_EXISTS") {
            form.setErrors({
              email: t("common:email_exist"),
            });
            variant = "none";
          }
          if (code === "PHONE_NUMBER_EXISTS") {
            form.setErrors({
              phoneNumber: t("common:phone_number_exists"),
            });
            variant = "none";
          }
        }
        if (process.env.NODE_ENV !== "production") {
          console.error(error);
        }
      })
      .finally(() => {
        if (variant === "none") return;
        const message = t(`${variant}.${isNew ? "create" : "update"}`);
        const ok = variant === "success";
        showNotification({
          color: ok ? "teal" : "red",
          title: ok ? t("common:success") : t("common:error"),
          message: message,
          icon: <IconCheck size={16} />,
        });
      });
  }

  return (
    <form
      onSubmit={form.onSubmit((values) => handleSubmit(values))}
      className="grid gap-1"
    >
      <TextInput
        withAsterisk
        label={t("first_name")}
        autoFocus
        {...form.getInputProps("firstName")}
      />

      <TextInput
        withAsterisk
        label={t("last_name")}
        {...form.getInputProps("lastName")}
      />

      <TextInput
        label={t("email")}
        type="email"
        withAsterisk
        {...form.getInputProps("email")}
      />
      <TextInput label={t("function")} {...form.getInputProps("title")} />

      <TextInput
        label={t("phoneNumber")}
        type="tel"
        {...form.getInputProps("phoneNumber")}
      />
      <PasswordInput
        label={t("password")}
        withAsterisk
        {...form.getInputProps("password")}
        description={
          isNew
            ? t("common:password_required_creation")
            : t("common:password_non_required_update")
        }
      />

      <Select
        label={t("role")}
        withAsterisk
        data={roles}
        {...form.getInputProps("roleId")}
      />

      <div className="flex justify-end gap-2 mt-4">
        {typeof cancel === "function" && (
          <Button onClick={cancel} variant="outline" color="gray">
            {t("common:cancel")}
          </Button>
        )}
        <Button type="submit" color="green" loading={loading}>
          {t("common:save")}
        </Button>
      </div>
    </form>
  );
}
