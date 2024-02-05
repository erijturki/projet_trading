import { gql, useMutation } from "@apollo/client";
import { Button, PasswordInput, TextInput, Title } from "@mantine/core";
import { useForm } from "@mantine/form";
import clsx from "clsx";
import { motion } from "framer-motion";
import { useTranslation } from "next-i18next";
import Link from "next/link";
import { useRouter } from "next/router";
import { useState } from "react";
import Cookies from "universal-cookie";
import { useAuthContext } from "../../context/AuthContext";
import { loginDataFields } from "../../query/login";
import Logo from "../Logo";

const cookies = new Cookies();

const LOGIN_MUTATION = gql`
  ${loginDataFields}
  mutation Login($email: String!, $password: String!) {
    login(email: $email, password: $password) {
      ...LoginDataFields
    }
  }
`;

interface Props {
  className?: string;
}

export default function LoginForm(props: Props) {
  const { t } = useTranslation("auth");
  const router = useRouter();

  const [isSuccess, setIsSuccess] = useState(false);
  const { handleLogin } = useAuthContext();
  const [login, { loading }] = useMutation(LOGIN_MUTATION);

  const form = useForm({
    initialValues: {
      email: "",
      password: "",
    },
    validate: {
      email: (value) =>
        /^\S+@\S+$/.test(value) ? null : t("common:invalid_email"),
      password: (value) =>
        value.length < 2 ? t("common:required_input") : null,
    },
  });

  function handleSubmit(model: typeof form.values) {
    const { password } = model;
    // Trim all white space from the email input
    const email = model.email.replace(/\s/g, "");
    login({ variables: { email, password } })
      .then(({ data }) => {
        const { login } = data;
        if (login?.user && login?.token) {
          setIsSuccess(true);
          handleLogin(login.token, login.user);
          const url = cookies.get("tkr_redirect") || "/app/dashboard";
          router.push(url);
          cookies.remove("tkr_redirect", { path: "/" });
        }
      })
      .catch((error) => {
        if (process.env.NODE_ENV !== "production") {
          console.error(error);
        }
        // Handel backend errors
        error.message === "Bad email or password." &&
          form.setErrors({ password: t("wrong_password") });

        error.message === "Users are not allowed to this dashboard" &&
          form.setErrors({ password: t("user_must_not_be_client") });

        error.message === "User is undefined" &&
          form.setErrors({ password: t("unknown_user") });
      });
  }

  return (
    <div
      className={clsx(
        "bg-white h-full flex flex-col gap-8 p-16 items-center justify-start pb-12",
        props.className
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
        <Logo
          width={120}
          height={25}
          className="mx-auto mt-16 mb-12 lg:mx-0 lg:mb-36 lg:mt-0"
        />
      </motion.div>

      <motion.form
        key="login-form"
        onSubmit={form.onSubmit((model) => handleSubmit(model))}
        className="w-full flex flex-col gap-2 max-w-xs mx-auto"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{
          duration: 0.2,
          delay: 0.3,
        }}
      >
        <Title order={3} className="hidden lg:block mb-8 mx-auto uppercase">
          {t("connect")}
        </Title>
        <TextInput
          label={t("email")}
          name="email"
          type="email"
          withAsterisk
          disabled={loading}
          autoComplete="email"
          {...form.getInputProps("email")}
        />
        <PasswordInput
          label={t("password")}
          name="password"
          withAsterisk
          disabled={loading}
          autoComplete="current-password"
          className="w-full"
          {...form.getInputProps("password")}
        />
        <Button
          type="submit"
          className="mt-4"
          loading={loading}
          disabled={isSuccess}
          color={isSuccess ? "green" : "blue"}
        >
          {t(isSuccess ? "redirecting" : "connect")}
        </Button>
        <Link
          href="/auth/forget-password"
          className="hover:underline text-sm opacity-60 mx-auto mt-1 lg:mt-8"
        >
          {t("forget-password-?")}
        </Link>
      </motion.form>
    </div>
  );
}
