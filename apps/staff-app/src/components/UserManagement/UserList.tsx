import { TableHeader } from "@app/components/Headers";
import { Card, Modal } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { useTranslation } from "next-i18next";
import UserForm from "./Form/UserForm";
import ListTable from "./Tables/ListTable";
import CreateNewUserButton from "./misc/CreateNewUserButton";

function List() {
  const { t } = useTranslation("user");
  const [opened, { open, close }] = useDisclosure(false);

  return (
    <>
      <TableHeader
        title={t("title")}
        backString={t("navigation:administration")}
        backUrl="/admin"
        Actions={() => <CreateNewUserButton open={open} />}
      />
      <Modal opened={opened} onClose={close} title={t("create_user")}>
        <UserForm user={null} cancel={close} />
      </Modal>
      <Card padding="sm" className="overflow-visible">
        <ListTable />
      </Card>
    </>
  );
}

export default List;
