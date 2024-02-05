import { Badge } from "@mantine/core";
import clsx from "clsx";
import { memo, ReactNode } from "react";

export interface Badge {
  title: ReactNode;
  bg: string;
  fg: string;
}
interface Props {
  badge: Badge;
  className?: string;
}

function ExiryNavBadge(props: Props) {
  const { className, badge } = props;

  return (
    <Badge
      className={clsx(className, "item-badge")}
      style={{
        backgroundColor: badge.bg,
        color: badge.fg,
      }}
    >
      {badge.title}
    </Badge>
  );
}

export default memo(ExiryNavBadge);
