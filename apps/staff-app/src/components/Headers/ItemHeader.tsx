import { Paper, ScrollArea, Text, Title } from "@mantine/core";
import { useMediaQuery } from "@mantine/hooks";
import { IconArrowNarrowLeft } from "@tabler/icons-react";
import clsx from "clsx";
import { useTranslation } from "next-i18next";
import Link from "next/link";
import { ReactNode } from "react";

interface Props {
  title: string;
  subtitle?: string;
  backUrl?: string;
  subTabs?: ReactNode;
  tabs?: ReactNode;
  supHeader?: ReactNode;
  subHeader?: ReactNode;
  defaultIsOpen?: boolean;
}

export default function ItemHeader(props: Props) {
  const { t } = useTranslation();

  const isLG = useMediaQuery("(min-width: 1024px)", true, {
    getInitialValueInEffect: false,
  });

  const backUrlRender = (
    <Text color="dimmed" size="xs">
      <Link href={props.backUrl} className="flex items-center gap-1 w-fit">
        <IconArrowNarrowLeft size="18" />
        {t("back")}
      </Link>
    </Text>
  );

  const subHeader = (
    <div className="flex items-center gap-2">{props.subHeader}</div>
  );

  return (
    <Paper p="md" pb={0} className="-mt-4 -mx-4 mb-4 border-b" radius={0}>
      {!props.subTabs && props.backUrl && backUrlRender}
      {!!props.supHeader ? props.supHeader : null}
      <div className="flex flex-col lg:flex-row justify-between lg:items-end">
        <div className={clsx({ "mb-4": isLG })}>
          {props.subTabs && props.backUrl && backUrlRender}
          <Title order={3}>{props.title}</Title>
          {props.subtitle && (
            <Text color="dimmed" size="sm">
              {props.subtitle}
            </Text>
          )}
          {isLG && !!props.subHeader ? subHeader : null}
        </div>
        {!isLG && (!!props.subTabs || !!props.subHeader) ? (
          <div className="flex gap-2 w-full items-center justify-between">
            {!!props.subHeader ? subHeader : null}
            {!!props.subTabs ? props.subTabs : null}
          </div>
        ) : null}
        <div className="flex flex-col items-end lg:justify-between">
          {isLG && !!props.subTabs ? props.subTabs : null}
          {!!props.tabs ? (
            <ScrollArea style={{ width: "100%" }} scrollbarSize={0}>
              {props.tabs}
            </ScrollArea>
          ) : null}
        </div>
      </div>
    </Paper>
  );
}
