import { parse } from "date-fns";
import { useTranslation } from "next-i18next";
import { DetailedHTMLProps, TimeHTMLAttributes } from "react";

interface DateFormatterProps
  extends DetailedHTMLProps<
    TimeHTMLAttributes<HTMLTimeElement>,
    HTMLTimeElement
  > {
  date: Date | string | number;
  time?: boolean;
  className?: string;
}

function DateFormatter(props: DateFormatterProps) {
  const { i18n } = useTranslation();

  const { date, time, className, ...otherProps } = props;
  let dateFormatted: Date;
  if (isValidDate(date)) {
    if (typeof date === "string" && date.length === 10) {
      dateFormatted = parse(date, "yyyy-MM-dd", new Date());
    } else dateFormatted = new Date(date);
  } else if (typeof date === "string" && parseInt(date)) {
    dateFormatted = new Date(parseInt(date));
  } else {
    return <span className="text-grey italic">--</span>;
  }

  const options: Intl.DateTimeFormatOptions = {};
  if (time === true) {
    options.year = "numeric";
    options.month = "numeric";
    options.day = "numeric";
    options.hour = "numeric";
    options.minute = "numeric";
    // options.second = "numeric";
    options.timeZone = "Europe/Helsinki";
  }
  const d = new Intl.DateTimeFormat(i18n.language, options).format(
    dateFormatted
  );
  return (
    <time
      {...otherProps}
      dateTime={dateFormatted.toISOString()}
      className={className}
    >
      {d}
    </time>
  );
}

function isValidDate(dateObject: string | number | Date) {
  if (!dateObject) return false;
  return new Date(dateObject).toString() !== "Invalid Date";
}

export default DateFormatter;
