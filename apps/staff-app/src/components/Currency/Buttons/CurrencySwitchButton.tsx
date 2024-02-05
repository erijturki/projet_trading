import { gql, useMutation } from "@apollo/client";
import {
  Button,
  Loader,
  Modal,
  Switch,
  Text,
  useMantineTheme,
} from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { showNotification } from "@mantine/notifications";
import { IconCheck } from "@tabler/icons-react";
import { useTranslation } from "next-i18next";
import { useState } from "react";
import { BsCheck2 } from "react-icons/bs";
import { IoMdClose } from "react-icons/io";

interface Props {
  id: number;
  isBlocked: boolean;
}
const TOGGLE_CURRENCY_BLOCKED = gql`
  mutation ToggleCurrencyBlocked($id: ID!) {
    toggleCurrencyBlocked(id: $id) {
      id
      isBlocked
    }
  }
`;

function ContractToggleIsActiveSwitch(props: Props) {
  const { id, isBlocked } = props;
  const { t } = useTranslation("currencies");
  const [opened, { open, close }] = useDisclosure(false);
  const [value, setValue] = useState(isBlocked);
  const theme = useMantineTheme();

  const [exec, { loading }] = useMutation(TOGGLE_CURRENCY_BLOCKED, {});

  const confirmAction = () => {
    let variant = "success";
    exec({ variables: { id } })
      .then(() => {
        close;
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
          `currencies:${variant}.${value ? "unblock" : "block"}`
        );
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
      <Switch
        value="actif"
        checked={value}
        disabled={loading}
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
        aria-labelledby="form-dialog-title"
        title={value ? t("validation.block") : t("validation.unblock")}
      >
        <Text className="mb-4">
          {value ? t("validation.block_desc") : t("validation.unblock_desc")}
        </Text>
        <div className="grid grid-cols-2 gap-8">
          <Button
            disabled={loading}
            onClick={close}
            color="gray"
            variant="outline"
            autoFocus
          >
            {t("translation:cancel")}
          </Button>

          <Button
            disabled={loading}
            onClick={confirmAction}
            color="red"
            className=" bg-red-500 hover:bg-red-800 text-white"
            id="client-users-confirm-remove"
          >
            {loading && (
              <Loader
                style={{
                  width: "18px",
                  height: "18px",
                }}
                className="mr-2"
              />
            )}
            {!value ? t("block") : t("unblock")}
          </Button>
        </div>
      </Modal>
    </>
  );
}

export default ContractToggleIsActiveSwitch;
