import LoginForm from "@app/components/AuthForm";
import Head from "@app/components/Head/Head";
import LoginCarousel from "@app/components/LoginCarousel";
import { withTranslations } from "@exiry/HOC/withTranslations";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <>
      <Head />
      <div className="flex flex-col-reverse md:flex-row md:flex-wrap md:justify-center min-h-screen overflow-hidden">
        <motion.div
          layoutId="auth_container"
          initial={false}
          layout
          className="bg-white flex-1 md:flex-initial md:w-1/2 xl:w-1/3 z-10"
        >
          <LoginForm />
        </motion.div>
        <LoginCarousel className="lg:w-1/2 xl:w-2/3 bg-[#f1f5fb]" />
      </div>
    </>
  );
}

export const getServerSideProps = withTranslations(async () => {
  // const redirect = context.req.cookies["tkr_redirect"] || null;
  // context.res.setHeader("Set-Cookie", "tkr_redirect=null; Max-Age=0; path=/");
  // return { props: { redirect } };
  return { props: {} };
});
