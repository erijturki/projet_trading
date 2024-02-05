import Head from "@app/components/Head";
import { TableHeader } from "@app/components/Headers";
import { withTranslations } from "@exiry/HOC/withTranslations";
import { Card } from "@mantine/core";
import { useTranslation } from "next-i18next";
import RolesWidget from "../../../src/components/AccessManagement/RolesWidget";
import Table from "../../../src/components/AccessManagement/Table";

export default function AccessManagementPage() {
  const { t } = useTranslation("accesses");
  return (
    <>
      <Head options={{ title: t("accesses") }} />
      <TableHeader
        backString={t("navigation:administration")}
        backUrl="/admin"
        title={t("title")}
        subtitle={t("accesses_description")}
      />
      <Card padding="sm" className="overflow-visible">
        <div className="flex flex-wrap justify-between p-4">
          <div className="w-4/12 mr-2">
            <RolesWidget />
          </div>
          <div className="w-8/12">
            <Table />
          </div>
        </div>
      </Card>
    </>
  );
}

export const getServerSideProps = withTranslations(undefined, ["accesses"]);
