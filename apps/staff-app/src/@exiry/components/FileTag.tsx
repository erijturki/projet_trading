import ClientOnly from "@exiry/components/ClientOnly";
import TextTrimmer from "@exiry/components/TextTrimmer";
import { formatFileSize } from "@exiry/helpers/misc";
import clsx from "clsx";
import { saveAs } from "file-saver";
import { useTranslation } from "next-i18next";
import { defaultStyles, FileIcon } from "react-file-icon";
import { MdAttachFile } from "react-icons/md";

export interface Attachment {
  size?: number;
  link: string;
  name: string;
  createdAt?: number | Date;
  uploadedBy?: {
    id: string;
    firstName: string;
    lastName: string;
  };
}

interface Props {
  variant?: "small" | "classic";
  item: Attachment;
}

export default function FileTag(props: Props) {
  const { item } = props;
  const variant = props.variant || "classic";
  const { t } = useTranslation();

  if (!item) return null;

  const frags = item.name.split(/[\s.]+/);
  const icon = frags[frags.length - 1];

  const handleClick = () => {
    saveAs(item.link, item.name);
  };

  return (
    <div
      role="button"
      key={item.name}
      onClick={handleClick}
      className={clsx("flex items-center text-sm", {
        "gap-4": variant === "classic",
        "gap-1": variant === "small",
      })}
    >
      <div
        className={clsx({
          "w-8 pl-2": variant === "classic",
          "pl-1": variant === "small",
        })}
      >
        <ClientOnly>
          {variant === "small" ? (
            <MdAttachFile />
          ) : (
            <FileIcon
              extension={icon}
              {...defaultStyles[icon]}
              color="white"
              size={28}
            />
          )}
        </ClientOnly>
      </div>
      <div className="text-xs">
        <div>
          <span
            className={clsx("", {
              "font-semibold text-sm": variant === "classic",
              "": variant === "small",
            })}
          >
            <TextTrimmer
              text={item.name}
              max={variant === "classic" ? 100 : 30}
            />
          </span>
          <span className="text-xs text-gray-400 italic ml-2">
            {formatFileSize(item.size)}
          </span>
        </div>
        {variant === "classic" && (
          <span className="text-xs text-gray-500">
            {t("by")} {item.uploadedBy.firstName} {item.uploadedBy.lastName}
          </span>
        )}
      </div>
    </div>
  );
}
