import { Divider, List } from "@mantine/core";
import clsx from "clsx";
import { Fragment, memo } from "react";
import { Menu } from "src/config/navigation";
import ExiryNavVerticalCollapse from "./vertical/ExiryNavVerticalCollapse";
import ExiryNavVerticalGroup from "./vertical/ExiryNavVerticalGroup";
import ExiryNavVerticalItem from "./vertical/ExiryNavVerticalItem";
import ExiryNavVerticalLink from "./vertical/ExiryNavVerticalLink";

interface Props {
  navigation: Menu;
  className?: string;
}

function ExiryNavigation(props: Props) {
  const { navigation, className } = props;

  if (navigation.length === 0) return null;

  return (
    <List className={clsx("navigation whitespace-nowrap", className)}>
      {navigation.map((item) => (
        <Fragment key={item.id}>
          {item.type === "group" ? (
            <ExiryNavVerticalGroup item={item} />
          ) : item.type === "collapse" ? (
            <ExiryNavVerticalCollapse item={item} nestedLevel={0} />
          ) : item.type === "item" ? (
            <ExiryNavVerticalItem item={item} nestedLevel={0} />
          ) : item.type === "link" ? (
            <ExiryNavVerticalLink item={item} nestedLevel={0} />
          ) : item.type === "divider" ? (
            <Divider className="my-16" />
          ) : null}
        </Fragment>
      ))}
    </List>
  );
}

export default memo(ExiryNavigation);
