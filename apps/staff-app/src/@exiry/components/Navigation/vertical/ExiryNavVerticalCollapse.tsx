import styled from "@emotion/styled";
import useAccess from "@exiry/hooks/useAccess";
import { ActionIcon, Collapse, List, Text } from "@mantine/core";
import { IconChevronDown, IconChevronUp } from "@tabler/icons-react";
import clsx from "clsx";
import { useTranslation } from "next-i18next";
import { useRouter } from "next/router";
import React, { Fragment, useEffect, useState } from "react";
import { Menu, MenuItemCollapse } from "src/config/navigation";
import ExiryNavBadge from "./../ExiryNavBadge";
import ExiryNavVerticalItem from "./ExiryNavVerticalItem";
import ExiryNavVerticalLink from "./ExiryNavVerticalLink";

const RootUl = styled.ul`
  padding: 0;
  &.open {
    background-color: rgba(0, 0, 0, 0.08);
  }
`;

function needsToBeOpened(location: string, item: MenuItemCollapse) {
  return location && isUrlInChildren(item, location);
}

function isUrlInChildren(parent: Menu[number], url: string) {
  if (!("children" in parent)) return false;

  for (let i = 0; i < parent.children.length; i++) {
    if ("children" in parent.children[i]) {
      if (isUrlInChildren(parent.children[i], url)) return true;
    }

    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-ignore
    const _url = parent.children[i].url ?? "";
    if (_url === url || url.includes(_url)) {
      return true;
    }
  }

  return false;
}

interface Props {
  item: MenuItemCollapse;
  nestedLevel: number;
  active?: boolean;
}

function ExiryNavVerticalCollapse(props: Props) {
  const router = useRouter();

  const { checkAccess } = useAccess();
  const hasAccess = checkAccess(props.item.auth);

  const { t } = useTranslation("navigation");

  const [open, setOpen] = useState(() =>
    needsToBeOpened(router.pathname, props.item)
  );

  const { item, nestedLevel, active } = props;
  const paddingValue = 40 + nestedLevel * 16;
  const listItemPadding =
    nestedLevel > 0 ? "pl-" + (paddingValue > 80 ? 80 : paddingValue) : "pl-2";

  useEffect(() => {
    if (needsToBeOpened(router.pathname, props.item)) {
      setOpen(true);
    }
  }, [router.pathname, props.item]);

  function handleClick() {
    setOpen(!open);
  }

  function handleClickTo(url: string, hasAccess: boolean) {
    if (!hasAccess) {
      setOpen(!open);
      return false;
    }
    // dispatch(Actions.navbarCloseMobile());
    router.push(url);
  }

  // Check if the children has the permissions
  let childrenPermissions = true;
  item.children.forEach((element) => {
    childrenPermissions = childrenPermissions && checkAccess(element.auth);
  });

  return (
    <RootUl className={clsx({ open: !!open })}>
      {(hasAccess || childrenPermissions) && (
        <List.Item
          // item: {
          //   height: 40,
          //   width: "calc(100% - 16px)",
          //   borderRadius: "0 20px 20px 0",
          //   paddingRight: 12,
          //   color: theme.palette.text.primary,
          //   "&.square": {
          //     width: "100%",
          //     borderRadius: "0",
          //   },
          // },
          className={clsx(listItemPadding, active)}
        >
          {item.Icon && (
            <item.Icon
              className="text-16 shrink-0 mr-16"
              color="action"
              onClick={() => {
                handleClickTo(item.url, hasAccess);
              }}
            />
          )}
          <div className="flex ">
            <Text
              className="list-item-text"
              onClick={() => {
                handleClickTo(item.url, hasAccess);
              }}
            >
              {t(item.slug)}
            </Text>
            {item.badge && (
              <ExiryNavBadge className="mr-4" badge={item.badge} />
            )}

            {childrenPermissions && (
              <ActionIcon onClick={handleClick}>
                {open ? <IconChevronUp /> : <IconChevronDown />}
              </ActionIcon>
            )}
          </div>
        </List.Item>
      )}

      {item.children && (
        <Collapse in={open} className="collapse-children">
          {item.children.map((item) => (
            <Fragment key={item.id}>
              {item.type === "item" && (
                <ExiryNavVerticalItem
                  item={item}
                  nestedLevel={nestedLevel + 1}
                />
              )}

              {item.type === "link" && (
                <ExiryNavVerticalLink
                  item={item}
                  nestedLevel={nestedLevel + 1}
                  active={active}
                />
              )}
            </Fragment>
          ))}
        </Collapse>
      )}
    </RootUl>
  );
}

export default React.memo(ExiryNavVerticalCollapse);
