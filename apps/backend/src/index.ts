import exiryServerFactory from "@exiry/core/index";

const port = process.env.PORT || config.port || 8885;
try {
  // @ts-ignore
  if (typeof PhusionPassenger != "undefined") {
    // @ts-ignore
    PhusionPassenger.configure({ autoInstall: false });
  }
  let p = port;
  // @ts-ignore
  if (typeof PhusionPassenger != "undefined") {
    p = "passenger";
  }

  exiryServerFactory(p).catch(catchError);
} catch (error) {
  catchError(error);
}
