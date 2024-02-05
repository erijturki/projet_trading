import { axiosFactory } from "@exiry/helpers/axios";
import { ActionIcon, Button, FileInput, Modal } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { showNotification } from "@mantine/notifications";

import { IconCheck, IconEdit, IconUpload } from "@tabler/icons-react";
import { useTranslation } from "next-i18next";
import { useState } from "react";
import { useAuthContext } from "src/context/AuthContext";
interface Props {
  refetch: () => void;
}

export function UpdateProfilePictureButton({ refetch }: Props) {
  const { t } = useTranslation("user");

  const [file, setFile] = useState<File>();
  const [loading, setLoading] = useState(false);
  const { setUser, user } = useAuthContext();

  const [opened, { open, close }] = useDisclosure(false);

  const handleSubmit = () => {
    setLoading(true);
    let variant = "success";
    const axios = axiosFactory();
    const url = `/users/upload-profile`;
    const formData = new FormData();
    formData.append("files", file);
    return axios
      .post(url, formData, {
        headers: { "content-type": "multipart/form-data" },
      })
      .then(({ data }) => {
        setUser({ ...user, profileImage: data?.profileImage });
        refetch();
        close();
      })
      .catch((error) => {
        variant = "error";
        if (process.env.NODE_ENV !== "production") {
          console.error(error);
        }
      })
      .finally(() => {
        const message = t(`user:${variant}.${"upload_profile"}`);
        const ok = variant === "success";
        showNotification({
          color: ok ? "teal" : "red",
          title: ok ? t("common:success") : t("common:error"),
          message: message,
          icon: <IconCheck size={16} />,
        });
        setLoading(false);
      });
  };

  return (
    <>
      <ActionIcon variant="light" color="blue" className="-mt-8" onClick={open}>
        <IconEdit size={20} />
      </ActionIcon>
      <Modal opened={opened} onClose={close} withCloseButton={false}>
        <FileInput
          label={t("user:upload_profile_picture")}
          icon={<IconUpload size="16px" />}
          accept="image/*"
          onChange={setFile}
          className="mb-3"
          required
          withAsterisk
        />
        <div className="flex justify-end gap-2">
          <Button onClick={close} variant="outline" color="gray">
            {t("common:cancel")}
          </Button>
          <Button
            type="submit"
            className="transition-colors"
            disabled={!file}
            onClick={handleSubmit}
            loading={loading}
          >
            {t("common:save")}
          </Button>
        </div>
      </Modal>
    </>
  );
}
