import useAccess from "@exiry/hooks/useAccess";
import {
  clsx,
  createStyles,
  getStylesRef,
  UnstyledButton,
} from "@mantine/core";
import { useTranslation } from "next-i18next";
import Link from "next/link";
import { useRouter } from "next/router";
import React from "react";
import { MenuItemItem } from "src/config/navigation";
import ExiryNavBadge from "../ExiryNavBadge";

const useStyles = createStyles((theme) => ({
  mainLink: {
    display: "flex",
    alignItems: "center",
    width: "100%",
    fontSize: theme.fontSizes.xs,
    padding: `8px ${theme.spacing.xs}`,
    borderRadius: theme.radius.sm,
    fontWeight: 500,
    color:
      theme.colorScheme === "dark"
        ? theme.colors.dark[0]
        : theme.colors.gray[7],
    [`& .${getStylesRef("mainLinkIcon")}`]: {
      color:
        theme.colorScheme === "dark"
          ? theme.colors.dark[2]
          : theme.colors.gray[6],
    },
    "&:hover": {
      backgroundColor:
        theme.colorScheme === "dark"
          ? theme.colors.dark[6]
          : theme.colors.gray[1],
      color: theme.colorScheme === "dark" ? theme.white : theme.black,
    },
    "&.active": {
      backgroundColor:
        theme.colorScheme === "dark"
          ? theme.colors.dark[6]
          : theme.colors.blue[0],
      color: theme.colorScheme === "dark" ? theme.white : theme.colors.blue[6],
      [`& .${getStylesRef("mainLinkIcon")}`]: {
        color:
          theme.colorScheme === "dark" ? theme.white : theme.colors.blue[5],
      },
    },
  },
  mainLinkInner: {
    display: "flex",
    alignItems: "center",
    flex: 1,
  },
  mainLinkIcon: {
    ref: getStylesRef("mainLinkIcon"),
    marginRight: theme.spacing.sm,
  },
}));

interface Props {
  item: MenuItemItem;
  nestedLevel: number;
}

function FuseNavVerticalItem(props: Props) {
  const { classes } = useStyles();
  const { item, nestedLevel } = props;

  const router = useRouter();
  const { t } = useTranslation("navigation");

  const { checkAccess } = useAccess();
  const hasAccess = checkAccess(item.auth);

  const paddingValue = nestedLevel * 16;

  // const handleClickTo = () => {
  //   router.push(item.url);
  // };

  if (!hasAccess) {
    return null;
  }

  const isActive = router.pathname == item.url;

  return (
    <UnstyledButton
      component={Link}
      href={item.url}
      // onClick={handleClickTo}
      className={clsx(classes.mainLink, "", { active: isActive })}
      style={{ marginLeft: paddingValue }}
    >
      <div className={clsx(classes.mainLinkInner)}>
        <item.Icon size={20} className={classes.mainLinkIcon} stroke={1.5} />
        <span>{t(item.slug)}</span>
      </div>
      {item.badge && <ExiryNavBadge className="mr-4" badge={item.badge} />}
    </UnstyledButton>
  );
}

export default React.memo(FuseNavVerticalItem);
