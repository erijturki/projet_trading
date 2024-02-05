import { useEffect, useState } from "react";

import { gql, useMutation } from "@apollo/client";

import { Button, Modal, Switch, Text, useMantineTheme } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { showNotification } from "@mantine/notifications";
import { IconCheck } from "@tabler/icons-react";
import { useTranslation } from "next-i18next";
import { BsCheck2 } from "react-icons/bs";
import { IoMdClose } from "react-icons/io";

const toggleUserActivation = gql`
  mutation updateUser($data: UserInput!) {
    updateUser(data: $data) {
      id
      isActive
    }
  }
`;

function UserSwitchComponent(props) {
  const { t } = useTranslation("user");
  const theme = useMantineTheme();
  const [opened, { open, close }] = useDisclosure(false);
  const { id, isActive, name } = props;
  const [value, setValue] = useState(isActive);
  const [exec, { loading }] = useMutation(toggleUserActivation);
  useEffect(() => {
    setValue(props.value);
  }, [props.value]);

  const confirmAction = () => {
    let variant = "success";
    exec({
      variables: {
        data: {
          id: id,
          isActive: !value,
        },
      },
    })
      .then(() => {
        close();
        setValue(!value);
      })
      .catch((error) => {
        variant = "error";
        if (process.env.NODE_ENV !== "production") {
          console.error(error);
        }
      })
      .finally(() => {
        const message = t(
          `${variant}.${value ? "inactive_user" : "active_user"}`
        );
        const ok = variant === "success";

        showNotification({
          color: ok ? "teal" : "red",
          title: ok ? t("common:success") : t("common:error"),
          message: message,
          icon: <IconCheck size={16} />,
          autoClose: true,
        });
      });
  };

  return (
    <>
      <Switch
        value="actif"
        checked={value}
        color={value ? "green" : "red"}
        onClick={open}
        thumbIcon={
          value ? (
            <BsCheck2
              size={12}
              color={theme.colors.teal[theme.fn.primaryShade()]}
            />
          ) : (
            <IoMdClose
              size={12}
              color={theme.colors.red[theme.fn.primaryShade()]}
            />
          )
        }
      />
      <Modal
        opened={opened}
        onClose={close}
        title={value ? t("inactive_user") : t("active_user")}
      >
        <Text>
          {value
            ? t("inactive_user_desc", { name })
            : t("active_user_desc", { name })}
        </Text>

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
          <Button
            loading={loading}
            onClick={confirmAction}
            color={value ? "red" : "blue"}
          >
            {t(`buttons.${value ? "deactivate" : "activate"}`)}
          </Button>
        </div>
      </Modal>
    </>
  );
}

export default UserSwitchComponent;
