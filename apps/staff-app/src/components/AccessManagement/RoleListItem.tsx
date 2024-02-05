import { gql, useMutation } from "@apollo/client";
import { ActionIcon, TextInput, Tooltip } from "@mantine/core";
import { showNotification } from "@mantine/notifications";
import { IconCheck, IconEdit, IconTrash } from "@tabler/icons-react";
import { useTranslation } from "next-i18next";
import { useSearchParams } from "next/navigation";
import { useRouter } from "next/router";
import { useEffect, useRef, useState } from "react";
import { MdSave } from "react-icons/md";
import { RiUserSettingsLine } from "react-icons/ri";
import slugify from "slugify";
import { gQlQuery } from "./RolesWidget";
import clsx from "clsx";

const DELETE_MUTATION = gql`
  mutation DeleteRole($id: ID!) {
    deleteRole(id: $id) {
      id
    }
  }
`;
const UPDATE_MUTATION = gql`
  mutation UpdateRole($data: RoleInput!) {
    updateRole(data: $data) {
      id
      name
      canBeDeleted
    }
  }
`;
interface UpdateData {
  id: string;
  name: string;
}
// eslint-disable-next-line @typescript-eslint/no-unused-vars
function RoleListItem({ role, disabled, handler }) {
  const route = useRouter();
  const params = useSearchParams();
  const { t } = useTranslation();
  const inputRef = useRef<HTMLInputElement>();
  const selectedRole = params.get("slug")?.split("-")[0] || "";
  const [isEditable, setIsEditable] = useState(false);
  const [roleName, setRoleName] = useState(role?.name);

  const [deleteRole] = useMutation(DELETE_MUTATION, {
    refetchQueries: [gQlQuery],
  });

  const [updateRole] = useMutation(UPDATE_MUTATION, {
    refetchQueries: [gQlQuery],
  });

  useEffect(() => {
    if (isEditable && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isEditable]);

  const handleClick = () => {
    if (role.id) {
      let slug = "/admin/accesses-management/";
      const roleName = slugify(role.name).toLowerCase();
      slug = slug + role.id;
      if (roleName) slug = slug + "-" + roleName;
      route.push(slug);
    }
    if (typeof handler === "function") handler();
  };

  const handleDelete = () => {
    deleteRole({ variables: { id: role.id } })
      .then(() => {
        close;
      })
      .catch((error) => {
        if (process.env.NODE_ENV !== "production") {
          console.error(error);
        }
      })
      .finally(() => {
        showNotification({
          color: "teal",
          title: t("accesses:delete_succ"),
          message: t("accesses:delete_succ_msg"),
          icon: <IconCheck size={16} />,
        });
      });
  };
  const handleUpdate = () => {
    let variant = "success";

    const data: UpdateData = {
      id: role.id,
      name: roleName,
    };
    updateRole({ variables: { data } })
      .then(() => {
        setIsEditable(false);
      })
      .catch((error) => {
        variant = "error";

        if (process.env.NODE_ENV !== "production") {
          console.log(error);
        }
      })
      .finally(() => {
        const ok = variant === "success";
        const message = ok
          ? t("accesses:update_succ")
          : t("accesses:update_err");

        showNotification({
          color: ok ? "teal" : "red",
          title: ok ? t("common:success") : t("common:error"),
          message: message,
          icon: <IconCheck size={16} />,
        });
      });
  };

  return (
    <div
      id={"role-" + role.id}
      className="flex gap-2 justify-between items-center"
    >
      {!isEditable ? (
        <div
          onClick={handleClick}
          role="button"
          className={clsx("w-full flex gap-2 items-center", {
            "text-sky-700 font-bold": role.id === selectedRole,
          })}
        >
          <RiUserSettingsLine />
          {role.name}
        </div>
      ) : (
        <TextInput
          value={roleName}
          className="w-full"
          onChange={(event) => {
            setRoleName(event.target.value);
          }}
          ref={inputRef}
        />
      )}
      {role.id !== 0 && (
        <div className="flex flex-nowrap">
          {!isEditable ? (
            <ActionIcon
              color="blue"
              variant="transparent"
              onClick={() => {
                setIsEditable(true);
              }}
            >
              <IconEdit size={20} />
            </ActionIcon>
          ) : (
            <ActionIcon
              variant="transparent"
              color="blue"
              onClick={() => {
                handleUpdate();
              }}
              title={t("common:save")}
            >
              <MdSave size={20} />
            </ActionIcon>
          )}

          <Tooltip
            label={
              role.canBeDeleted
                ? t("accesses:delete")
                : t("accesses:delete_err_msg")
            }
          >
            <span>
              <ActionIcon
                color={!role.canBeDeleted ? "gray" : "red"}
                variant="transparent"
                onClick={() => {
                  handleDelete();
                }}
                disabled={!role.canBeDeleted}
              >
                <IconTrash size={20} />
              </ActionIcon>
            </span>
          </Tooltip>
        </div>
      )}
    </div>
  );
}
export default RoleListItem;
