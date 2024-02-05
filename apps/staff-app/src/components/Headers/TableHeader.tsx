import {
  ActionIcon,
  Card,
  Collapse,
  Divider,
  Text,
  Title,
} from "@mantine/core";
import { IconArrowNarrowLeft, IconChartPie } from "@tabler/icons-react";
import clsx from "clsx";
import Link from "next/link";
import { useState } from "react";

interface Props {
  title: string;
  subtitle?: string;
  backUrl?: string;
  backString?: string;
  Stats?: (props: unknown) => JSX.Element;
  Actions?: (props: unknown) => JSX.Element;
  defaultIsOpen?: boolean;
  className?: string;
}

export default function TableHeader(props: Props) {
  const [isOpen, setIsOpen] = useState(props.defaultIsOpen ?? false);
  const showActions = !!props.Stats || !!props.Actions;

  return (
    <Card padding="sm" className={clsx(props.className)}>
      {props.backUrl ? (
        <div className="flex">
          <Link href={props.backUrl} className="flex items-center gap-1 w-fit">
            <IconArrowNarrowLeft color="gray" size="18" />
            {props.backString ? (
              <Text color="dimmed" size="xs">
                {props.backString}
              </Text>
            ) : (
              "null"
            )}
          </Link>
        </div>
      ) : null}
      <div className="flex justify-between">
        <div>
          <Title order={3}>{props.title}</Title>
          {props.subtitle && (
            <Text color="dimmed" size="sm">
              {props.subtitle}
            </Text>
          )}
        </div>
        {showActions && (
          <div className="flex gap-2">
            {props.Stats ? (
              <ActionIcon
                onClick={() => setIsOpen(!isOpen)}
                size="lg"
                style={props.Actions ? { width: "36px", height: "36px" } : {}}
                variant="light"
                className="transition-colors"
                color={isOpen ? "green" : "gray"}
              >
                <IconChartPie />
              </ActionIcon>
            ) : null}
            {props.Actions ? <props.Actions /> : null}
          </div>
        )}
      </div>
      {props.Stats && (
        <Collapse in={isOpen}>
          <Divider my="xs" />
          <props.Stats />
        </Collapse>
      )}
    </Card>
  );
}
