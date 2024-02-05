import Head from "@app/components/Head";
import ProfileForm from "@app/components/ProfileForm";
import PasswordForm from "@app/components/ProfileForm/PasswordForm";
import { withTranslations } from "@exiry/HOC/withTranslations";
import { Card, Tabs } from "@mantine/core";
import { IconLock, IconUserCircle } from "@tabler/icons-react";
import { useTranslation } from "next-i18next";
import { useSearchParams } from "next/navigation";
import { useRouter } from "next/router";

export default function MyProfile() {
  const { t } = useTranslation("navigation");

  const params = useSearchParams();
  const router = useRouter();

  const activeTab = params.get("slug") || "profile";

  return (
    <>
      <Head options={{ title: t("my_profile") }} />
      <section>
        <div className="container">
          <Tabs
            defaultValue="profile"
            className="container"
            value={activeTab}
            onTabChange={(value) => {
              router.push(`/my/${value}`);
            }}
          >
            <Tabs.List>
              <Tabs.Tab value="profile" icon={<IconUserCircle size={17} />}>
                {t("my_profile")}
              </Tabs.Tab>
              <Tabs.Tab value="password" icon={<IconLock size={18} />}>
                {t("password")}
              </Tabs.Tab>
            </Tabs.List>
            <Tabs.Panel value="profile" className="mt-6">
              <Card>
                <ProfileForm className="w-full" />
              </Card>
            </Tabs.Panel>

            <Tabs.Panel value="password" className="mt-6">
              <Card>
                <PasswordForm />
              </Card>
            </Tabs.Panel>
          </Tabs>
        </div>
      </section>
    </>
  );
}

export const getServerSideProps = withTranslations(undefined, ["user"]);
