import { ApolloProvider } from "@apollo/client";
import { RouterTransition } from "@exiry/components/RoutingProgress";
import { MantineProvider } from "@mantine/core";
// import { Inter, Open_Sans } from "@next/font/google";
import { Notifications } from "@mantine/notifications";
import { AnimatePresence } from "framer-motion";
import TimeAgo from "javascript-time-ago";
import en from "javascript-time-ago/locale/en.json";
import fr from "javascript-time-ago/locale/fr.json";
import { NextPage } from "next";
import { appWithTranslation, useTranslation } from "next-i18next";
import { AppProps, NextWebVitalsMetric } from "next/app";
import { ReactElement, ReactNode, useEffect } from "react";
import { AuthContextProvider } from "src/context/AuthContext";
import { main } from "../src/config/navigation";
import Layout from "../src/layout";
import { useApollo } from "../src/lib/apollo-client";
import { event, pageView } from "../src/lib/gtag";
import "../styles/globals.scss";

import { DatesProvider } from "@mantine/dates";
import "dayjs/locale/en";
import "dayjs/locale/fr";
import Head from "next/head";
import { ColorSchemaContextProvider } from "src/context/ColorSchemaContext";

// const openSans = Open_Sans({ subsets: ["latin"] });
// const inter = Inter({ subsets: ["latin"] });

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
  const { t, i18n } = useTranslation();
  const apolloClient = useApollo(pageProps);

  useEffect(() => {
    TimeAgo.addLocale(en);
    TimeAgo.addDefaultLocale(fr);
  }, []);

  useEffect(() => {
    const handleRouteChange = (url: URL) => {
      const _url = url.toString();
      const route = main.find((item) => "url" in item && item.url === _url);
      if (!route) return;
      pageView(url, "slug" in route ? t(`navigation:${route?.slug}`) : "");
    };
    router.events.on("routeChangeComplete", handleRouteChange);
    return () => router.events.off("routeChangeComplete", handleRouteChange);
  }, [router.events, t]);

  return (
    <>
      <Head>
        <meta
          name="viewport"
          content="minimum-scale=1, initial-scale=1, width=device-width"
        />
      </Head>
      <ApolloProvider client={apolloClient}>
        <AuthContextProvider>
          <ColorSchemaContextProvider>
            {(mode) => (
              <MantineProvider
                withGlobalStyles
                withNormalizeCSS
                theme={{
                  colorScheme: mode,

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
                <Notifications />
                <DatesProvider settings={{ locale: i18n.language }}>
                  <Layout>
                    <AnimatePresence mode="wait" initial={true}>
                      <Component {...pageProps} />
                    </AnimatePresence>
                  </Layout>
                </DatesProvider>
              </MantineProvider>
            )}
          </ColorSchemaContextProvider>
        </AuthContextProvider>
      </ApolloProvider>
    </>
  );
}

export default appWithTranslation(MyApp);
