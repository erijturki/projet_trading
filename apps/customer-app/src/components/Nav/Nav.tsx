import { Burger } from "@mantine/core";
import clsx from "clsx";
import { useEffect, useState } from "react";
import { mainMenu, MenuItem } from "../../config/navigation";
import Logo from "../Logo";
import classes from "./Nav.module.scss";
import NavItem from "./NavItem";

function Nav() {
  const list: MenuItem[] = mainMenu || [];

  const [open, setOpen] = useState(false);
  const handleClick = () => setOpen(!open);

  useEffect(() => {
    const handleEsc = (event: KeyboardEvent) => {
      if ((event.keyCode || event.key) === 27) setOpen(false);
    };
    window.addEventListener("keydown", handleEsc);
    return () => {
      window.removeEventListener("keydown", handleEsc);
    };
  }, []);

  return (
    <>
      <Burger
        className={clsx("md:hidden transition-opacity", {
          "opacity-0": open,
          "opacity-100": !open,
        })}
        color="white"
        opened={open}
        onClick={handleClick}
      />
      <nav
        className={clsx(classes["nav-menu"], {
          active: open,
        })}
      >
        <div
          className={clsx(classes["mobile-nav-menu-header"], { active: open })}
        >
          <Logo width={116} height={30} />
          <Burger opened={open} onClick={handleClick} />
        </div>
        {list.map((item) => (
          <NavItem key={item.id} item={item} setClick={setOpen} />
        ))}
      </nav>
    </>
  );
}

export default Nav;
