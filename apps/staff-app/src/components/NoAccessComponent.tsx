import { Text } from "@mantine/core";
import { useTranslation } from "next-i18next";
import { MdBlockFlipped } from "react-icons/md";

export default function NoAccessComponent() {
  const { t } = useTranslation();

  return (
    <div className="flex flex-col gap-4 h-full justify-center items-center bg-gray-200/30 rounded p-8">
      <MdBlockFlipped size={100} color="gray" />
      <Text fw={700} fz="lg" color={"dimmed"} className="max-w-3xl text-center">
        {t("accesses:no_access")}
      </Text>
    </div>
  );
}
