import { TableContextContainer } from "@app/components/ActivityLogs/TableContext";
import Head from "@app/components/Head";
import { TableHeader } from "@app/components/Headers";
import { withTranslations } from "@exiry/HOC/withTranslations";
import { Card } from "@mantine/core";
import { useTranslation } from "next-i18next";
import ActivityLog from "../../../src/components/ActivityLogs/ActivityLogs";

function ActivityLogPage() {
  const { t } = useTranslation("activityLog");

  return (
    <>
      <Head options={{ title: t("activity_log") }} />
      <TableHeader
        backString={t("navigation:administration")}
        backUrl="/admin"
        title={t("activity_log")}
      />
      <TableContextContainer>
        <Card padding="sm" className="overflow-visible">
          <ActivityLog />
        </Card>
      </TableContextContainer>
    </>
  );
}

export const getServerSideProps = withTranslations(undefined, ["activityLog"]);

export default ActivityLogPage;
