import { axiosFactory } from "@exiry/helpers/axios";
import { ActionIcon, Button, FileInput, Modal, Text } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { showNotification } from "@mantine/notifications";

import { IconCheck, IconEdit, IconUpload } from "@tabler/icons-react";
import { useTranslation } from "next-i18next";
import { Dispatch, SetStateAction, useState } from "react";

interface Props {
  setLogo: Dispatch<SetStateAction<string>>;
  mode: string;
}
export default function UpdateLogoButton({ mode, setLogo }: Props) {
  const { t } = useTranslation("options");
  const [file, setFile] = useState<File>();
  const [loading, setLoading] = useState(false);

  const [opened, { open, close }] = useDisclosure(false);

  const handleSubmit = () => {
    setLoading(true);
    let variant = "success";
    const axios = axiosFactory();
    const url = `/options/upload-logo`;
    const formData = new FormData();
    formData.append("files", file);
    formData.append("mode", mode);
    return axios
      .post(url, formData, {
        headers: { "content-type": "multipart/form-data" },
      })
      .then(({ data }) => {
        console.log({ data });
        setLogo(data?.profileImage);
        close();
      })
      .catch((error) => {
        variant = "error";
        if (process.env.NODE_ENV !== "production") {
          console.error(error);
        }
      })
      .finally(() => {
        const message = t(`${variant}.${"upload_logo"}`);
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
          label={t("i.upload_logo")}
          icon={<IconUpload size="16px" />}
          accept="image/*"
          onChange={setFile}
          className="mb-3"
          required
          withAsterisk
        />
        <Text className="text-xl font-mono text-red-500">
          {t("i.logo_dimension_alert")}
        </Text>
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
