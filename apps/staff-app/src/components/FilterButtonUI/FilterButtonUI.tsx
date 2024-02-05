import { ActionIcon, Indicator } from "@mantine/core";
import { useTranslation } from "next-i18next";
import { forwardRef } from "react";
import { FaFilter } from "react-icons/fa";
// import { useAuthContext } from "src/context/AuthContext";

interface Props {
  toggle?: () => void;
  isOpen?: boolean;
  activeFilters: number;
}

function FilterButtonUI(props: Props, ref) {
  const { t } = useTranslation();
  const { activeFilters, ...others } = props;

  // const { user } = useAuthContext();
  // const uAF = user?.usesAdvancedFilters ?? false;

  return (
    <ActionIcon
      ref={ref}
      size="lg"
      className="min-w-0"
      aria-label={t("filter_the_table")}
      // onClick={() => {
      //   if (typeof toggle === "function" && uAF) {
      //     toggle();
      //   }
      // }}
      {...others}
    >
      <Indicator disabled={activeFilters <= 0} withBorder color="green">
        <FaFilter />
      </Indicator>
    </ActionIcon>
  );
}

const TargetButtonRef = forwardRef<HTMLButtonElement, Props>(FilterButtonUI);

export default TargetButtonRef;
