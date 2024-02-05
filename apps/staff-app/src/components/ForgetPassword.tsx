import { gql, useMutation } from "@apollo/client";
import { Button, TextInput, Title } from "@mantine/core";
import { useForm } from "@mantine/form";
import clsx from "clsx";
import { motion } from "framer-motion";
import { useTranslation } from "next-i18next";
import Link from "next/link";
import { useState } from "react";
import Logo from "./Logo";

const RESET_PASSWORD_MUTATION = gql`
  mutation forgetPassword($email: String!) {
    forgetPassword(email: $email)
  }
`;
export default function ForgetPasswordForm() {
  const { t } = useTranslation("auth");
  const [sent, setSent] = useState(false);
  const [forgetPassword, { loading }] = useMutation(RESET_PASSWORD_MUTATION);

  const form = useForm({
    initialValues: {
      email: "",
    },
    validate: {
      email: (value) =>
        /^\S+@\S+$/.test(value) ? null : t("common:invalid_email"),
    },
  });

  function handleSubmit(model: typeof form.values) {
    // Trim all white space from the email input
    const email = model.email.replace(/\s/g, "");

    forgetPassword({ variables: { email } })
      .then(({ data }) => {
        const { forgetPassword } = data;
        if (forgetPassword) {
          setSent(true);
        }
      })
      .catch((error) => {
        if (process.env.NODE_ENV !== "production") {
          console.error(error);
        }
        const code = error.graphQLErrors[0].message;
        // Handel backend errors
        if (code == "No user found") {
          form.setErrors({
            email: `${t("no_user_found")}`,
          });
        }
      });
  }

  return (
    <div
      className={clsx(
        "bg-white h-full flex flex-col gap-8 p-8 lg:p-16 items-center justify-center lg:justify-start lg:pb-12"
      )}
    >
      <motion.div
        layoutId="login-logo"
        className="w-full max-w-xl mx-auto"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{
          duration: 0.2,
          delay: 0.1,
        }}
      >
        <Logo width={120} height={25} className="mx-auto lg:mx-0 lg:mb-40" />
      </motion.div>
      <motion.form
        layoutId="login-form"
        onSubmit={form.onSubmit((model) => handleSubmit(model))}
        className="w-full flex flex-col gap-2 max-w-md mx-auto"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{
          duration: 0.2,
          delay: 0.3,
        }}
      >
        {!sent ? (
          <>
            <Title order={3} className="hidden lg:block mb-8 mx-auto uppercase">
              {t("forget-password")}
            </Title>
            <TextInput
              label={t("email")}
              name="email"
              type="email"
              required
              disabled={loading}
              autoComplete="email"
              className="w-full"
              {...form.getInputProps("email")}
            />
            <Button type="submit" className="" loading={loading}>
              {t("reset-my-password")}
            </Button>
          </>
        ) : (
          <>{t("reset-password-email-info")}</>
        )}
        <Link
          href="/auth/login"
          className="hover:underline text-sm opacity-60 mx-auto mt-1 lg:mt-8"
        >
          {t("back-to-login-form")}
        </Link>
      </motion.form>
    </div>
  );
}
