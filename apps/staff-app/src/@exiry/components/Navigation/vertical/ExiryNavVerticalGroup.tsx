import useAccess from "@exiry/hooks/useAccess";
import { Divider, Text } from "@mantine/core";
import { useTranslation } from "next-i18next";
import { Fragment, memo } from "react";
import { MenuItemGroup } from "src/config/navigation";
import ExiryNavVerticalCollapse from "./ExiryNavVerticalCollapse";
import ExiryNavVerticalItem from "./ExiryNavVerticalItem";
import ExiryNavVerticalLink from "./ExiryNavVerticalLink";

interface Props {
  item: MenuItemGroup;
}

function ExiryNavVerticalGroup(props: Props) {
  const { item } = props;

  const { t } = useTranslation("navigation");
  const { checkAccess } = useAccess();

  if (!checkAccess(item.auth)) return null;

  // Check if the children has the permissions
  let childrenPermissions = true;
  item.children.forEach((element) => {
    childrenPermissions =
      childrenPermissions &&
      ("auth" in element ? checkAccess(element.auth) : true);
  });

  return (
    <>
      {childrenPermissions && (
        <Text size="xs" weight={500} color="dimmed" className="mb-2 ml-2">
          {t(item.slug)}
        </Text>
      )}
      {item.children && (
        <>
          {item.children.map((item) => (
            <Fragment key={item.id}>
              {item.type === "collapse" ? (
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
        </>
      )}
    </>
  );
}

export default memo(ExiryNavVerticalGroup);
