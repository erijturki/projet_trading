import { useTranslation } from "next-i18next";

export default function NoData() {
  const { t } = useTranslation();
  return (
    <div className="flex flex-col items-center justify-center min-h-[200px] p-14 bg-white rounded-md">
      <div className="inline-flex rounded-full bg-blue-300 p-2">
        <div className="rounded-full stroke-white bg-blue-400 p-4">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="40"
            height="40"
            viewBox="0 0 24 24"
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path stroke="none" d="M0 0h24v24H0z" fill="none"></path>
            <path d="M12 6m-8 0a8 3 0 1 0 16 0a8 3 0 1 0 -16 0"></path>
            <path d="M4 6v6a8 3 0 0 0 16 0v-6"></path>
            <path d="M4 12v6a8 3 0 0 0 16 0v-6"></path>
          </svg>
        </div>
      </div>
      <h1 className="mt-5 text-2xl font-bold text-slate-600 lg:text-2xl !leading-6 text-center">
        {t("no_data")}
      </h1>
    </div>
  );
}
