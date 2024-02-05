import { ApolloProvider } from "@apollo/client";
import { RouterTransition } from "@exiry/components/RoutingProgress";
import { MantineProvider } from "@mantine/core";
import { AnimatePresence } from "framer-motion";
import TimeAgo from "javascript-time-ago";
import en from "javascript-time-ago/locale/en.json";
import fr from "javascript-time-ago/locale/fr.json";
import { NextPage } from "next";
import { appWithTranslation, useTranslation } from "next-i18next";
import { AppProps, NextWebVitalsMetric } from "next/app";
import { ReactElement, ReactNode, useEffect } from "react";
import { navigation } from "../src/config/navigation";
import Layout from "../src/layout";
import { useApollo } from "../src/lib/apollo-client";
import { event, pageView } from "../src/lib/gtag";
import "../styles/globals.scss";

TimeAgo.addLocale(en);
TimeAgo.addDefaultLocale(fr);

type NextPageWithLayout = NextPage & {
  getLayout?: (page: ReactElement) => ReactNode;
};

type AppPropsWithLayout = AppProps & {
  Component: NextPageWithLayout;
};

export function reportWebVitals(metric: NextWebVitalsMetric) {
  const { id, name, label, value } = metric;
  event({
    label: id,
    action: name,
    category: label === "web-vital" ? "Web Vitals" : "Next.js custom metric",
    // values must be integers
    value: Math.round(name === "CLS" ? value * 1000 : value),
    // avoids affecting bounce rate.
    nonInteraction: true,
  });
}

function MyApp({ Component, pageProps, router }: AppPropsWithLayout) {
  const { t } = useTranslation();
  const apolloClient = useApollo(pageProps);

  useEffect(() => {
    const handleRouteChange = (url: URL) => {
      const _url = url.toString();
      const route = navigation.find((item) => item.url === _url);
      pageView(url, route?.slug ? t(`navigation:${route?.slug}`) : "");
    };
    router.events.on("routeChangeComplete", handleRouteChange);
    return () => router.events.off("routeChangeComplete", handleRouteChange);
  }, [router.events, t]);
  return (
    <ApolloProvider client={apolloClient}>
      <MantineProvider
        withGlobalStyles
        withNormalizeCSS
        theme={{
          black: "#1e293b",

          primaryColor: "green",

          colors: {
            blue: [
              "#eaf2fa",
              "#c0d7f1",
              "#96bce8",
              "#6ca1df",
              "#4286d6",
              "#296dbd",
              "#205593",
              "#173d69",
              "#0e243f",
              "#050c15",
            ],
            green: [
              "#edf8f0",
              "#c9e9d1",
              "#a5dab3",
              "#80cb94",
              "#5cbc76",
              "#43a35c",
              "#347f48",
              "#255a33",
              "#16361f",
              "#07120a",
            ],
          },
        }}
      >
        <RouterTransition />

        <Layout>
          <AnimatePresence mode="wait" initial={true}>
            <Component {...pageProps} />
          </AnimatePresence>
        </Layout>
      </MantineProvider>
    </ApolloProvider>
  );
}

export default appWithTranslation(MyApp);
