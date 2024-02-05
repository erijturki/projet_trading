import { ActionIcon, Modal } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { IconEdit } from "@tabler/icons-react";

import { useTranslation } from "next-i18next";
import CurrencyForm from "../CurrencyForm";

interface Props {
  id: number;
}

export default function UpdateCurrencyButton(props: Props) {
  const { t } = useTranslation("currencies");
  const { id } = props;
  const [opened, { open, close }] = useDisclosure(false);

  return (
    <>
      <ActionIcon variant="light" onClick={open}>
        <IconEdit size={20} />
      </ActionIcon>
      <Modal opened={opened} onClose={close} title={t("update_currency")}>
        <CurrencyForm id={id} cancel={close} />
      </Modal>
    </>
  );
}
