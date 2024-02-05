import { gql, useMutation, useQuery } from "@apollo/client";
import {
  Alert,
  Avatar,
  Button,
  Loader,
  LoadingOverlay,
  Select,
  TextInput,
  Title,
} from "@mantine/core";
import { useForm } from "@mantine/form";
import { showNotification } from "@mantine/notifications";
import { IconAlertCircle, IconCheck } from "@tabler/icons-react";
import clsx from "clsx";
import { useTranslation } from "next-i18next";
import { useEffect } from "react";
import { UpdateProfilePictureButton } from "./UpdateProfilePictureButton";

const ME_PROFILE = gql`
  query MeProfile {
    me {
      id
      firstName
      lastName
      email
      phoneNumber
      language
      profileImage
    }
  }
`;

interface Query {
  me: MeProfile;
}

export interface MeProfile {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  language: string;
  profileImage: string;
}

const UPDATE_PROFILE = gql`
  mutation UpdateMyProfile($data: UserOwnProfileInput!) {
    updateMyProfile(data: $data) {
      email
      firstName
      id
      language
      lastName
      phoneNumber
    }
  }
`;

interface Props {
  className?: string;
}

export default function ProfileForm(props: Props) {
  const { t } = useTranslation();

  const {
    data,
    loading: loadingProfile,
    error,
    refetch,
  } = useQuery<Query>(ME_PROFILE);
  const myProfile = data?.me;

  const [updateProfile, { loading }] = useMutation(UPDATE_PROFILE);

  const required = (value: string) =>
    !value || value.length < 2 ? `${t("required_input")}` : null;

  const email = (value: string) =>
    value.length > 1 ||
    /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/.test(value)
      ? null
      : `${t("invalid_email")}`;

  const phoneNumber = (value: string) =>
    +value > 1 || (+value > 0 && /^([0-9]|#|\+|\*)+$/.test(value))
      ? null
      : `${t("invalid_phone")}`;

  const form = useForm({
    initialValues: {
      firstName: "",
      lastName: "",
      email: "",
      language: "",
      phoneNumber: "",
    },
    validate: {
      email: email,
      phoneNumber: phoneNumber,
      firstName: required,
      lastName: required,
      language: required,
    },
  });

  useEffect(() => {
    if (!myProfile) return;
    for (const key of Object.keys(form.values)) {
      const value = myProfile[key] || "";
      form.setFieldValue(key, value);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [myProfile]);

  const updateMyInfo = (data: typeof form.values) => {
    let isOk: boolean;
    if (data.email) delete data.email;
    updateProfile({ variables: { data } })
      .then(() => {
        isOk = true;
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
          title: isOk ? `${t("success")}` : `${t("error")}`,
          message: isOk
            ? `${t("profile.success_update")}`
            : `${t("profile.error_update")}`,
          icon: <IconCheck size={16} />,
          autoClose: false,
        });
      });
  };

  return (
    <div className="flex flex-col xl:flex-row gap-6">
      <div className="relative">
        <Avatar
          src={myProfile?.profileImage}
          className="w-36 h-36 rounded-full"
        />
        <UpdateProfilePictureButton refetch={refetch} />
      </div>
      <form
        onSubmit={form.onSubmit(updateMyInfo)}
        className={clsx(
          "flex flex-col gap-2 lg:max-w-2xl col-span-2",
          props.className
        )}
      >
        <LoadingOverlay
          visible={loadingProfile}
          loader={<Loader color="blue" />}
          overlayBlur={2}
        />
        {error && (
          <Alert
            icon={<IconAlertCircle size={16} />}
            title="Oups !"
            color="red"
          >
            {t("generic_server_error")}
          </Alert>
        )}
        <Title order={2} className="mb-2">
          {t("update_edit")}
        </Title>

        <TextInput
          label={t("profile.first_name")}
          aria-label={t("profile.first_name")}
          withAsterisk
          {...form.getInputProps("firstName")}
        />
        <TextInput
          label={t("profile.last_name")}
          aria-label={t("profile.last_name")}
          withAsterisk
          {...form.getInputProps("lastName")}
        />
        <TextInput
          disabled
          label={t("profile.e_mail")}
          aria-label={t("profile.e_mail")}
          {...form.getInputProps("email")}
        />
        <Select
          label={t("profile.language")}
          aria-label={t("profile.language")}
          data={[{ value: "fr_FR", label: "fr_FR" }]}
          withAsterisk
          {...form.getInputProps("language")}
        />
        <TextInput
          label={t("profile.phone")}
          aria-label={t("profile.phone")}
          withAsterisk
          {...form.getInputProps("phoneNumber")}
        />

        <Button type="submit" loading={loading} className="mt-2 self-start">
          {t("save")}
        </Button>
      </form>
    </div>
  );
}
