import { ApolloError } from "@apollo/client";
import Head from "@app/components/Head";
import { TableHeader } from "@app/components/Headers";
import EmailOptions from "@app/components/OptionsApp/EmailOptions";
import FileOptions from "@app/components/OptionsApp/FileOptions";
import GeneralOptions from "@app/components/OptionsApp/GeneralOptions";
import ImapConfig from "@app/components/OptionsApp/ImapConfig";
import LogoOptions from "@app/components/OptionsApp/LogoOptions";
import { OptionsGroups } from "@app/components/OptionsApp/OptionsGroups";
import UserOptions from "@app/components/OptionsApp/UserOptions";
import { GET_OPTIONS, OptionsQuery } from "@app/components/OptionsApp/queris";
import { addApolloState, initializeApollo } from "@app/lib/apollo-client";
import { withTranslations } from "@exiry/HOC/withTranslations";
import { Card, Space, Text, Title } from "@mantine/core";
import { GetServerSidePropsContext } from "next";
import { useTranslation } from "next-i18next";
import { useSearchParams } from "next/navigation";
import { ReactNode } from "react";

type Option = OptionsQuery["options"][number];

export interface GroupComponentProps {
  options: Map<Option["name"], Option["value"]>;
}

export const groups: Readonly<
  Record<string, ((props: GroupComponentProps) => ReactNode) | string>
> = {
  general: GeneralOptions,
  email: EmailOptions,
  "file-storage": FileOptions,
  users: UserOptions,
  imap_Config: ImapConfig,
  logo: LogoOptions,
};

function OptionsPage({ options }) {
  const searchParams = useSearchParams();
  const { t } = useTranslation("options");
  const selectedGroup = searchParams.get("group") || Object.keys(groups)[0];
  const Component = groups[selectedGroup];

  const indexedOptions = new Map<Option["name"], Option["value"]>();
  for (const option of options) {
    indexedOptions.set(option.name, option.value);
  }

  return (
    <>
      <Head options={{ title: t("config") }} />
      <>
        <TableHeader
          backString={t("navigation:administration")}
          backUrl="/admin"
          title={t("config")}
        />
        <div className="flex flex-col lg:flex-row gap-4">
          <OptionsGroups groups={Object.keys(groups)} active={selectedGroup} />
          <Card className="flex-1">
            <Title order={3}>{t(`groups.${selectedGroup}`)}</Title>
            {t([`groups.${selectedGroup}_desc`, ""]) && (
              <Text color="dimmed" size="sm">
                {t(`groups.${selectedGroup}_desc`)}
              </Text>
            )}
            <Space h="xs" />
            <Component options={indexedOptions} />
          </Card>
        </div>
      </>
    </>
  );
}

export default OptionsPage;

export const getServerSideProps = withTranslations(
  async (context: GetServerSidePropsContext) => {
    const client = initializeApollo(null, context.req);

    let options = [] as OptionsQuery["options"],
      error: unknown = null;
    try {
      const { data } = await client.query<OptionsQuery>({
        query: GET_OPTIONS,
      });
      options = data?.options || [];
    } catch (_error) {
      if (_error instanceof ApolloError) {
        error = _error.message;
      } else error = "Error fetching data";
    }

    return addApolloState(client, {
      props: { options, error },
    });
  },
  ["options"]
);
