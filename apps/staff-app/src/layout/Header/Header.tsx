import { gql, useMutation } from "@apollo/client";
import UserMenuButton from "@app/components/UserMenu/Button";
import {
  ActionIcon,
  Burger,
  ColorScheme,
  Header,
  MediaQuery,
  useMantineTheme,
} from "@mantine/core";
import { IconMoon, IconSun } from "@tabler/icons-react";
import Link from "next/link";
import { useColorSchemaContext } from "src/context/ColorSchemaContext";
import Logo from "../../components/Logo";

interface Props {
  isOpen: boolean;
  setOpen: (state: boolean) => void;
  setMode?: (theme: ColorScheme) => void;
}
export const SET_MODE_MUTATION = gql`
  mutation SetUserMode($mode: String!) {
    setUserMode(mode: $mode)
  }
`;

function ExiryHeader(props: Props) {
  const theme = useMantineTheme();
  const { setMode, mode } = useColorSchemaContext();

  const [mutateSetMode] = useMutation(SET_MODE_MUTATION);
  async function handleMode() {
    mutateSetMode({
      variables: {
        mode: mode === "dark" ? "light" : "dark",
      },
    }).finally(() => {
      setMode(mode === "dark" ? "light" : "dark");
    });
  }

  return (
    <Header height={{ base: 50 }} p="md" className="flex items-center gap-2">
      <MediaQuery largerThan="sm" styles={{ display: "none" }}>
        <Burger
          opened={props.isOpen}
          onClick={() => props.setOpen(!props.isOpen)}
          size="sm"
          color={theme.colors.gray[6]}
        />
      </MediaQuery>
      <Link href="/app/dashboard" className="items-center block">
        <Logo priority={true} width={100} height={20} dark={true} />
      </Link>
      <div className="flex-1 flex items-center justify-between gap-2">
        <div className="flex items-center justify-between flex-1 md:justify-start md:w-auto">
          {/* {user && <NavigationMenu />} */}
        </div>

        <UserMenuButton />
        <ActionIcon
          onClick={() => handleMode()}
          color="primary"
          variant="light"
          size="lg"
          radius="xl"
        >
          {mode === "dark" ? <IconSun /> : <IconMoon />}
        </ActionIcon>
      </div>
    </Header>
  );
}

export default ExiryHeader;
