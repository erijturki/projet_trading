import { gql, useMutation } from "@apollo/client";
import Logo from "@app/components/Logo";
import { withTranslations } from "@exiry/HOC/withTranslations";
import { Button, PasswordInput, Title } from "@mantine/core";
import { useForm } from "@mantine/form";
import clsx from "clsx";
import { motion } from "framer-motion";
import { useTranslation } from "next-i18next";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

export const RESET_PASSWORD_MUTATION = gql`
  mutation resetPassword($newPassword: String!, $token: String!) {
    resetPassword(newPassword: $newPassword, token: $token)
  }
`;

export default function ResetPasswordForm() {
  const { t } = useTranslation("auth");
  const router = useRouter();
  const params = useSearchParams();
  const token = params.get("slug");

  const [sent, setSent] = useState(false);
  const [resetPassword, { loading }] = useMutation(RESET_PASSWORD_MUTATION);

  const form = useForm({
    initialValues: {
      password: "",
      "password-confirm": "",
    },
    validate: {
      password: (value) =>
        value.length < 2 ? `${t("common:required_input")}` : null,
      "password-confirm": (value, values) =>
        value !== values.password ? `${t("invalid_passwords")}` : null,
    },
  });

  let timeout: NodeJS.Timeout;

  useEffect(() => {
    return () => {
      if (timeout) clearTimeout(timeout);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSubmit = (model: typeof form.values) => {
    const password = model.password;
    if (!password || !token) return;
    resetPassword({ variables: { newPassword: password, token } })
      .then(() => {
        setSent(true);
        timeout = setTimeout(() => {
          router.push("/auth/login");
        }, 5000);
      })
      .catch((error) => {
        if (process.env.NODE_ENV !== "production") {
          console.error(error);
        }
        const code = error.graphQLErrors[0].extensions.code;
        console.log(code);
        // Handel backend errors
        if (code === "BAD_RESET_TOKEN") {
          form.setErrors({
            password: `${t("bad_reset_token")}`,
          });
        } else
          form.setErrors({
            password: `${t("error_password")}`,
          });
      });
  };

  return (
    <div
      className={clsx(
        "bg-white h-screen flex flex-col gap-8 p-8 lg:p-16 items-center justify-center lg:justify-start lg:pb-12"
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
        <Title order={3} className="hidden lg:block mb-8 mx-auto uppercase">
          {t("reset-your-password")}
        </Title>
        {!sent ? (
          <>
            <PasswordInput
              label={t("password")}
              name="password"
              required
              disabled={loading}
              autoComplete="new-password"
              className="w-full"
              {...form.getInputProps("password")}
            />
            <PasswordInput
              label={t("confirm-password")}
              name="password-confirm"
              required
              disabled={loading}
              autoComplete="new-password"
              className="w-full"
              {...form.getInputProps("password-confirm")}
            />
            <Button type="submit" loading={loading} className="mt-4">
              {t("reset-my-password")}
            </Button>
          </>
        ) : (
          <>{t("success-reset-password-info")}</>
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

export const getServerSideProps = withTranslations();
