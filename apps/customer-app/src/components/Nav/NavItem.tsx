import clsx from "clsx";
import { useTranslation } from "next-i18next";
import { useRouter } from "next/router";
import {
  Dispatch,
  MouseEvent as ReactMouseEvent,
  SetStateAction,
  useEffect,
  useState,
} from "react";
import { MenuItem } from "../../config/navigation";
import classes from "./NavItem.module.scss";

interface NavItem {
  item: MenuItem;
  setClick: Dispatch<SetStateAction<boolean>>;
}

export default function NavItem(props: NavItem) {
  const { t } = useTranslation("navigation");
  const { item, setClick } = props;

  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const href = item.url.replace(
    /^(?:https?:\/\/)?(?:[^@\/\n]+@)?(?:www\.)?([^:\/?\n]+)/,
    ""
  );
  const selected = router.pathname === href || router.pathname + "/" === href;
  const hasChildren = item?.childItems?.length > 0;

  useEffect(() => {
    const handleStart = (url: string) => url !== href && setLoading(false);
    router.events.on("routeChangeStart", handleStart);
    return () => {
      router.events.off("routeChangeStart", handleStart);
    };
  });

  const handleClick = (e) => {
    e.preventDefault();
    setLoading(true);
    router.push(href);
    setClick(false);
  };

  const handleChildClick = (
    e: ReactMouseEvent<HTMLAnchorElement, MouseEvent>,
    href: string
  ) => {
    e.preventDefault();
    setLoading(true);
    router.push(href);
    setClick(false);
  };

  return (
    <>
      <div
        className={clsx(classes.link)}
        id={item.id ? "nav-item-" + item.id : ""}
      >
        <a
          href={href}
          aria-label={t(item.slug)}
          className={clsx(classes.link, { loading, active: selected })}
          onClick={handleClick}
        >
          {t(item.slug)}
          {hasChildren && <i className={classes["arrow-down"]}></i>}
        </a>
        {hasChildren && (
          <div className={classes["dropdown-content"]}>
            {item.childItems.map((child, i) => (
              <a
                href={child.url}
                key={i}
                aria-label={t(child.slug) || ""}
                onClick={(event) => handleChildClick(event, child.url)}
              >
                {t(child.slug)}
              </a>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
