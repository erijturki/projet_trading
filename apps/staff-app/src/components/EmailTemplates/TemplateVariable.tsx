import { removeTags } from "@exiry/helpers/misc";
import { Tooltip } from "@mantine/core";
import { useTranslation } from "next-i18next";

interface Props {
  variable: {
    name: string;
    description?: string;
    value?: string;
  };
}

export default function TemplateVariable(props: Props) {
  const { variable } = props;
  const { t } = useTranslation("emails");

  const onClick = () => {
    navigator.clipboard.writeText(variable.name);
  };

  return (
    <div>
      <Tooltip
        label={t("copy_variable_name")}
        aria-label={t("copy_variable_name")}
      >
        <div
          role="button"
          onClick={onClick}
          className="inline hover:underline text-blue-500 pointer"
        >
          {variable.name}
        </div>
      </Tooltip>
      {variable.value && (
        <div className="text-gray-400 italic text-xs">
          <span className="not-italic font-bold">{t("value")}:</span>{" "}
          {removeTags(variable.value)}
        </div>
      )}
      {variable.description && (
        <div className="text-gray-400 italic text-xs">
          {variable.description}
        </div>
      )}
    </div>
  );
}
