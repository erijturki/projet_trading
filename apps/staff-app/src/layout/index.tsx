import ExiryNavigation from "@exiry/components/Navigation/ExiryNavigation";
import { AppShell, clsx, Navbar, ScrollArea } from "@mantine/core";
import { useRouter } from "next/router";
import { ReactNode, useState } from "react";
import { main } from "src/config/navigation";
import Footer from "./Footer";
import ExiryHeader from "./Header";
import UserProfile from "./NavBar/UserProfile";

interface MainLayoutProps {
  children: ReactNode;
  className?: string;
}

function MainLayout(props: MainLayoutProps) {
  const router = useRouter();
  const showHeader = !router.pathname.includes("/auth");
  const [opened, setOpened] = useState(false);

  if (!showHeader) return <main className="flex-1">{props.children}</main>;

  return (
    <AppShell
      padding="md"
      navbarOffsetBreakpoint="sm"
      navbar={
        <Navbar hiddenBreakpoint="sm" hidden={!opened} width={{ sm: 210 }}>
          <Navbar.Section grow component={ScrollArea} p="xs">
            <ExiryNavigation navigation={main} />
          </Navbar.Section>

          <Navbar.Section p="xs">
            <UserProfile />
          </Navbar.Section>
        </Navbar>
      }
      header={<ExiryHeader isOpen={opened} setOpen={setOpened} />}
      classNames={{ root: clsx(props.className), main: "flex flex-col gap-4" }}
      styles={(theme) => ({
        main: {
          paddingRight: "1rem",
          backgroundColor:
            theme.colorScheme === "dark"
              ? theme.colors.dark[8]
              : theme.colors.gray[0],
        },
      })}
    >
      {props.children}
      <Footer />
    </AppShell>
  );
}

export default MainLayout;
