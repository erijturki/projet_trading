import { gql, useMutation } from "@apollo/client";
import { ActionIcon, Button, Modal, Text } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { showNotification } from "@mantine/notifications";
import { IconCheck, IconTrash } from "@tabler/icons-react";

import { useTranslation } from "next-i18next";
import { CURRENCIES_QUERY } from "../CurrencyTable";

const DELETE_MUTATION = gql`
  mutation DeleteCurrency($id: ID!) {
    deleteCurrency(id: $id) {
      id
    }
  }
`;

interface Props {
  id: number;
}

export function DeleteCurrencyButton(props: Props) {
  const { t } = useTranslation("currencies");

  const { id } = props;

  const [opened, { open, close }] = useDisclosure(false);

  const [deleteUser, { loading }] = useMutation(DELETE_MUTATION, {
    refetchQueries: [CURRENCIES_QUERY],
  });

  const confirmAction = () => {
    let variant = "success";
    deleteUser({ variables: { id } })
      .then(() => {
        close;
      })
      .catch((error) => {
        variant = "error";
        if (process.env.NODE_ENV !== "production") {
          console.error(error);
        }
      })
      .finally(() => {
        const message = t(`currencies:${variant}.delete`);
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
    <>
      <ActionIcon color="red" variant="light" onClick={open}>
        <IconTrash size={20} />
      </ActionIcon>
      <Modal
        opened={opened}
        onClose={close}
        title={t("validation.delete_currency")}
      >
        <Text>{t("validation.delete_currency_desc")}</Text>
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
