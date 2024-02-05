import { withTranslations } from "@exiry/HOC/withTranslations";
import { groups } from "./[group]";

export default function Home() {
  return <></>;
}

export const getServerSideProps = withTranslations(async () => {
  return {
    redirect: {
      permanent: true,
      destination: "/admin/options/" + Object.keys(groups)[0],
    },
  };
}, ["options"]);
