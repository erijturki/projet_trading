import clsx from "clsx";
import { isValid } from "date-fns";
import { useTranslation } from "next-i18next";
import ReactTimeAgo from "react-time-ago";

interface Props {
  date: string | number | Date;
  className?: string;
  noWrap?: boolean;
}

function SinceDate(props: Props) {
  const { date } = props;
  const { i18n, t } = useTranslation();

  let dateFormatted: Date;
  if (date instanceof Date || typeof date === "number") {
    if (isValid(date)) dateFormatted = new Date(date);
  } else if (parseInt(date)) {
    dateFormatted = new Date(parseInt(date));
  }

  if (!dateFormatted)
    return <span className="text-grey italic">{t("calendar:never")}</span>;

  if (props.noWrap)
    return <ReactTimeAgo date={dateFormatted} locale={i18n.language} />;

  return (
    <span className={clsx("italic", props.className)}>
      <ReactTimeAgo date={dateFormatted} locale={i18n.language} />
    </span>
  );
}

export default SinceDate;
