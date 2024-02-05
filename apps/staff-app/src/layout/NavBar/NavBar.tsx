import ExiryNavigation from "@exiry/components/Navigation/ExiryNavigation";
import { Navbar, ScrollArea } from "@mantine/core";
import { main } from "src/config/navigation";
import UserProfile from "./UserProfile";

interface Props {
  isOpen: boolean;
  setOpen: (state: boolean) => void;
}

export default function ExiryNavBar(props: Props) {
  return (
    <Navbar hidden={!props.isOpen} width={{ sm: 210 }}>
      <Navbar.Section grow component={ScrollArea} p="xs">
        <ExiryNavigation navigation={main} />
      </Navbar.Section>

      <Navbar.Section p="xs">
        <UserProfile />
      </Navbar.Section>
    </Navbar>
  );
}
