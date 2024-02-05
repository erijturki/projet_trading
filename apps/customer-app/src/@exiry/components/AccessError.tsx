import { useTranslation } from "next-i18next";

export default function AccessError() {
  const { t } = useTranslation("support");

  return (
    <div className="flex items-center justify-center bg-white rounded-md py-20">
      <div className="text-center">
        <div className="inline-flex rounded-full bg-red-100 p-2">
          <div className="rounded-full stroke-red-400 bg-red-200 p-4">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="40"
              height="40"
              viewBox="0 0 24 24"
              stroke-width="2"
              fill="none"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path stroke="none" d="M0 0h24v24H0z" fill="none"></path>
              <path d="M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0"></path>
              <path d="M5.7 5.7l12.6 12.6"></path>
            </svg>
          </div>
        </div>
        <h1 className="mt-5 text-3xl font-bold text-slate-800 lg:text-4xl">
          {t("common:oops")}
        </h1>
        <p className="text-slate-500 mt-5 text-md">{t("access_error")}</p>
      </div>
    </div>
  );
}
