import ForgetPasswordForm from "@app/components/ForgetPassword";
import Head from "@app/components/Head/Head";
import { withTranslations } from "@exiry/HOC/withTranslations";
import { motion } from "framer-motion";

export default function ForgetPassword() {
  return (
    <>
      <Head />
      <div className="flex flex-col-reverse lg:flex-row lg:flex-wrap min-h-screen overflow-hidden">
        <motion.div
          initial={false}
          layout
          layoutId="auth_container"
          className="bg-white flex-1"
        >
          <ForgetPasswordForm />
        </motion.div>
      </div>
    </>
  );
}

export const getStaticProps = withTranslations();
