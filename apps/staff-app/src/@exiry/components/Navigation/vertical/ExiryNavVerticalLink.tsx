import useAccess from "@exiry/hooks/useAccess";
import { List, Text } from "@mantine/core";
import clsx from "clsx";
import { useTranslation } from "next-i18next";
import React from "react";
import { MenuItemLink } from "src/config/navigation";
import ExiryNavBadge from "../ExiryNavBadge";

interface Props {
  item: MenuItemLink;
  nestedLevel: number;
  active?: boolean;
}

function FuseNavVerticalLink(props: Props) {
  const { item, nestedLevel, active } = props;

  const { checkAccess } = useAccess();
  const { t } = useTranslation("navigation");

  const hasAccess = checkAccess(item.auth);

  const paddingValue = 40 + nestedLevel * 16;
  const listItemPadding =
    nestedLevel > 0 ? "pl-" + (paddingValue > 80 ? 80 : paddingValue) : "pl-24";

  if (!hasAccess) {
    return null;
  }

  function handleClickTo() {
    window.open(item.url);
  }

  return (
    <List.Item
      onClick={handleClickTo}
      className={clsx(listItemPadding, active)}
    >
      {item.Icon && (
        <item.Icon className="text-16 shrink-0 mr-16" color="action" />
      )}
      <Text className="list-item-text">{t(item.slug)}</Text>
      {item.badge && <ExiryNavBadge className="mr-4" badge={item.badge} />}
    </List.Item>
  );
}

export default React.memo(FuseNavVerticalLink);
