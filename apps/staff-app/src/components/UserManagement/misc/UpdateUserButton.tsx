import withAccess from "@exiry/HOC/withAccess";
import { ActionIcon, Modal } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { IconEdit } from "@tabler/icons-react";
import { useTranslation } from "next-i18next";
import { useSearchParams } from "next/navigation";
import UserForm from "../Form/UserForm";

function UpdateUserButton(props) {
  const { t } = useTranslation();
  const params = useSearchParams();
  const { user } = props;
  const slug = params.get("slug");

  const [opened, { open, close }] = useDisclosure(false);

  return (
    <>
      <ActionIcon variant="light" onClick={open}>
        <IconEdit size={20} />
      </ActionIcon>
      <Modal opened={opened} onClose={close} title={t("user:update_user")}>
        <UserForm userId={parseInt(slug)} user={user} cancel={close} />
      </Modal>
    </>
  );
}
export default withAccess(UpdateUserButton, {
  slug: "users",
  scope: "edit",
});
