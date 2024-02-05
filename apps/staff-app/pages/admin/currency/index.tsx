import CurrencyContent from "@app/components/Currency/CurrencyContent";
import ExchangeContent from "@app/components/Currency/ExchangeContent";
import { TableContextContainer } from "@app/components/Currency/TableContext";
import Head from "@app/components/Head";
import { ItemHeader } from "@app/components/Headers";
import { withTranslations } from "@exiry/HOC/withTranslations";
import { Card, Tabs } from "@mantine/core";
import { useTranslation } from "next-i18next";

function Currencies() {
  const { t } = useTranslation("currencies");
  const tabs = ["list", "exchange_rate"];
  return (
    <>
      <Head options={{ title: t("currencies_list") }} />
      <Tabs defaultValue="list" keepMounted={false}>
        <ItemHeader
          title={t("currencies_list")}
          backUrl="/admin"
          tabs={
            <Tabs.List className="flex-nowrap">
              {tabs.map((tab) => (
                <Tabs.Tab key={tab} value={tab}>
                  {t(`tabs.${tab}`)}
                </Tabs.Tab>
              ))}
            </Tabs.List>
          }
        />
        <Tabs.Panel value="list" className="flex flex-col gap-4">
          <TableContextContainer>
            <CurrencyContent />
          </TableContextContainer>
        </Tabs.Panel>
        <Tabs.Panel
          value="exchange_rate"
          className="flex flex-col gap-4 max-w-md"
        >
          <Card className="overflow-visible">
            <ExchangeContent />
          </Card>
        </Tabs.Panel>
      </Tabs>
    </>
  );
}
export const getServerSideProps = withTranslations(undefined, ["currencies"]);

export default Currencies;
