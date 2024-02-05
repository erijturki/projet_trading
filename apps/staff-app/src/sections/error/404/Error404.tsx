import clsx from "clsx";
import { useTranslation } from "next-i18next";
import Link from "next/link";
import classes from "./Error404.module.scss";
import ErrorSvg from "./ErrorSvg";

export default function Error404() {
  const { t } = useTranslation();
  return (
    <section className="no-padding py-8">
      <div className="container">
        <div className={clsx(classes.root)}>
          <ErrorSvg />
          <div>
            <h2 className={clsx(classes.title)}>{t("404.title")}</h2>
            <p className={clsx(classes.description)}>
              {t("404.description")}
              <Link href="/" className="underline decoration-gray-300">
                {" "}
                {t("404.home_page")}
              </Link>
              .
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
