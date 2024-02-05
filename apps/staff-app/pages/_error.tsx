// import * as Sentry from "@sentry/nextjs";
import type { NextPage } from "next";
import type { ErrorProps } from "next/error";
import NextErrorComponent from "next/error";

// const isSentryActive = !!(
//   process.env.SENTRY_DSN || process.env.NEXT_PUBLIC_SENTRY_DSN
// );

const CustomErrorComponent: NextPage<ErrorProps> = (props) => {
  return <NextErrorComponent statusCode={props.statusCode} />;
};

CustomErrorComponent.getInitialProps = async (contextData) => {
  // if (isSentryActive) {
  //   await Sentry.captureUnderscoreErrorException(contextData);
  // }

  // This will contain the status code of the response
  return NextErrorComponent.getInitialProps(contextData);
};

export default CustomErrorComponent;
