import { Collapse, Divider } from "@mantine/core";
import { useTranslation } from "next-i18next";
import React, { useState } from "react";
import NewRoleItem from "./NewRoleItem";
import RoleListItem from "./RoleListItem";

function NewRoleWrapper({ loading, refetch }) {
  const { t } = useTranslation("accesses");

  const [showForm, setShowForm] = useState(false);
  const createNewRole = () => setShowForm(true);

  const onSuccess = () => {
    setShowForm(false);
    refetch();
  };

  return (
    <>
      <Divider className="my-2 opacity-50 max-w-[70%]" size="xs" />
      <Collapse in={showForm}>
        <NewRoleItem onSuccess={onSuccess} />
      </Collapse>
      <Collapse in={!showForm}>
        <RoleListItem
          disabled={loading || showForm}
          handler={createNewRole}
          role={{ id: 0, name: t("add_role") }}
        />
      </Collapse>
    </>
  );
}

export default NewRoleWrapper;
