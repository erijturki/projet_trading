import { Anchor, Card } from "@mantine/core";
import { IconArrowNarrowLeft } from "@tabler/icons-react";
import { useTranslation } from "next-i18next";
import Link from "next/link";

interface Props {
  url: string;
}

export default function ReturnToListCard(props: Props) {
  const { t } = useTranslation();
  return (
    <Card>
      <Link href={props.url} className="flex items-center gap-1 w-fit">
        <IconArrowNarrowLeft className="text-blue" />
        <Anchor>{t("back")}</Anchor>
      </Link>
    </Card>
  );
}
