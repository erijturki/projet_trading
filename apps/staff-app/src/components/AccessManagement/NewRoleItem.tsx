import { gql, useMutation } from "@apollo/client";
import { Button, Input, Tooltip } from "@mantine/core";
import { useTranslation } from "next-i18next";
import React, { useRef } from "react";
import { AiOutlineSend } from "react-icons/ai";

const gQl = gql`
  mutation createRole($name: String!) {
    createRole(name: $name) {
      id
    }
  }
`;

function NewRoleItem({ onSuccess }) {
  const { t } = useTranslation("accesses");

  const inputRef = useRef(null);
  const [mutate, { loading }] = useMutation(gQl);

  const handleSubmit = (event) => {
    event.preventDefault();
    const name = inputRef.current.value;
    if (!name) return false;
    mutate({ variables: { name } })
      .then(() => {
        onSuccess();
      })
      .catch((err) => {
        if (process.env.NODE_ENV !== "production") console.error(err);
      });
  };

  return (
    <form className="flex gap-2 w-full" onSubmit={handleSubmit}>
      <Input
        placeholder={t("role_name")}
        disabled={loading}
        ref={inputRef}
        className="w-full"
      />
      <Tooltip label={t("create_new_role")}>
        <Button
          aria-label="create a new role"
          type="submit"
          variant="light"
          disabled={loading}
          loading={loading}
          loaderPosition="right"
        >
          <AiOutlineSend />
        </Button>
      </Tooltip>
    </form>
  );
}

export default NewRoleItem;
