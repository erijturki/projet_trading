import { gql, useMutation } from "@apollo/client";
import withAccess from "@exiry/HOC/withAccess";
import { ActionIcon, Button, Modal, Text } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { showNotification } from "@mantine/notifications";
import { IconCheck, IconTrash } from "@tabler/icons-react";
import { useTranslation } from "next-i18next";
import { USERS_QUERY } from "../TableContext";

const DELETE_MUTATION = gql`
  mutation deleteUser($id: ID!) {
    deleteUser(id: $id) {
      id
    }
  }
`;

interface Props {
  userId: string;
  name: string;
}

function DeleteButton(props: Props) {
  const { t } = useTranslation("user");

  const { userId, name } = props;
  const [opened, { open, close }] = useDisclosure(false);

  const [deleteUser, { loading }] = useMutation(DELETE_MUTATION, {
    refetchQueries: [{ query: USERS_QUERY, variables: { search: "" } }],
  });

  const confirmAction = () => {
    let variant = "success";
    deleteUser({ variables: { id: userId } })
      .then(() => {
        close();
      })
      .catch((error) => {
        variant = "error";
        if (process.env.NODE_ENV !== "production") {
          console.error(error);
        }
      })
      .finally(() => {
        const ok = variant === "success";
        showNotification({
          color: ok ? "teal" : "red",
          title: ok ? t("common:success") : t("common:error"),
          message: t(`user:${variant}.delete`, { name: name }),
          icon: <IconCheck size={16} />,
          autoClose: true,
        });
      });
  };

  return (
    <>
      <ActionIcon color="red" variant="light" onClick={open}>
        <IconTrash size={20} />
      </ActionIcon>
      <Modal opened={opened} onClose={close} title={t("delete_user")}>
        <Text>{t("delete_user_desc")}</Text>
        <div className="flex mt-2 gap-2 justify-end">
          <Button
            disabled={loading}
            onClick={close}
            color="gray"
            variant="outline"
            autoFocus
          >
            {t("common:cancel")}
          </Button>
          <Button loading={loading} onClick={confirmAction} color="red">
            {t(`common:delete`)}
          </Button>
        </div>
      </Modal>
    </>
  );
}

export default withAccess(DeleteButton, {
  slug: "users",
  scope: "delete",
});
