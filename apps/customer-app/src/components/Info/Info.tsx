import { Text } from "@mantine/core";
import { ReactNode } from "react";

interface Props {
  label: string;
  children: ReactNode;
}

export default function Info(props: Props) {
  const { label, children } = props;
  return (
    <div>
      <Text className="md:text-sm" color="gray">
        {label}
      </Text>
      <Text className="flex-1 md:text-sm font-semibold">{children}</Text>
    </div>
  );
}
