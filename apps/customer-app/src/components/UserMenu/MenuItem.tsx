import { Menu } from "@mantine/core";
import { useRouter } from "next/router";
import { MouseEvent, MouseEventHandler, ReactNode } from "react";

interface MenuItemProps {
  href?: string;
  disabled?: boolean;
  onClick?: MouseEventHandler<HTMLButtonElement>;
  children: ReactNode;
}

export default function MenuItem(props: MenuItemProps) {
  const router = useRouter();

  const onClick = (event: MouseEvent<HTMLButtonElement>) => {
    if (props.href) {
      event.preventDefault();
      event.stopPropagation();
      router.push(props.href);
    }
    if (typeof props.onClick === "function") props.onClick(event);
  };

  return (
    <Menu.Item disabled={props.disabled} onClick={onClick}>
      {props.children}
    </Menu.Item>
  );
}
