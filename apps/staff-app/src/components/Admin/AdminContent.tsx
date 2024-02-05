import { Button, Card, Loader, LoadingOverlay, Title } from "@mantine/core";
import { useTranslation } from "next-i18next";
import { useRouter } from "next/router";
import { TableHeader } from "../Headers";
import useAdminMenu from "./useAdminMenu";

export default function AdminContent() {
  const data = useAdminMenu();

  const { t } = useTranslation("navigation");
  const router = useRouter();

  if (!Array.isArray(data) || data.length <= 0) {
    return (
      <div className="w-full max-w-512 pb-24 md:w-1/2 md:p-16">
        <LoadingOverlay
          visible
          loader={<Loader color="primary" />}
          overlayBlur={2}
        />
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-2 max-w-5xl mx-auto">
      <TableHeader className="lg:col-span-2" title={t("administration")} />
      {data.map((category) => (
        <Card withBorder key={category.id}>
          <Title order={5}>{t(category.title)}</Title>
          <div className="grid grid-cols-3 gap-2 mt-2">
            {category.elements.map((item) => (
              <Button
                variant="light"
                key={item.id}
                color="primary"
                classNames={{
                  root: "p-1 h-24",
                  inner: "flex-col w-full",
                  icon: "mx-0 mb-2",
                  label:
                    "h-min text-xs break-words whitespace-normal text-center",
                }}
                leftIcon={<item.icon size={32} />}
                onClick={() => router.push(item.url)}
              >
                {item.title}
              </Button>
            ))}
          </div>
        </Card>
      ))}
    </div>
  );
}
