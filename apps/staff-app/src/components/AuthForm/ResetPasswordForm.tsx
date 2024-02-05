import { gql, useMutation } from "@apollo/client";
import { Button, PasswordInput } from "@mantine/core";
import { useForm } from "@mantine/form";
import { useTranslation } from "next-i18next";
import Link from "next/link";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { useAuthContext } from "../../context/AuthContext";
import { loginDataFields } from "../../query/login";

export const RESET_PASSWORD_MUTATION = gql`
  ${loginDataFields}
  mutation resetPassword($password: String!, $token: String!) {
    resetPassword(password: $password, token: $token)
  }
`;

interface ResetPasswordFormProps {
  token?: string;
}

export default function ResetPasswordForm(props: ResetPasswordFormProps) {
  const { t } = useTranslation("auth");
  const router = useRouter();
  const { setUser, setLocalToken } = useAuthContext();

  const { token } = props;

  const [sent, setSent] = useState(false);
  const [resetPassword, { loading }] = useMutation(RESET_PASSWORD_MUTATION);

  const form = useForm({
    initialValues: {
      password: "",
      "password-confirm": "",
    },
    validate: {
      password: (value) =>
        value.length < 2 ? t("common:required_input") : null,
      "password-confirm": (value, values) =>
        value !== values.password ? t("invalid_passwords") : null,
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
    resetPassword({ variables: { password, token } })
      .then(({ data }) => {
        const login = data.resetPasswordWithToken;
        if (login?.user && login?.token) {
          setSent(true);
          setUser(login.user);
          setLocalToken(login.token);
          timeout = setTimeout(() => {
            router.push("/app/dashboard");
          }, 5000);
        }
      })
      .catch((error) => {
        if (process.env.NODE_ENV !== "production") {
          console.error(error);
        }
        // Handel backend errors
        form.setErrors({
          password: t("error_password"),
        });
      });
  };

  return (
    <form
      onSubmit={form.onSubmit((model) => handleSubmit(model))}
      className="max-w-md my-16 md:my-32 mx-auto flex flex-col gap-3"
    >
      <div className="text-xl font-bold text-center mt-3 mb-4 md:mt-0 md:mb-8">
        {t("reset-your-password")}
      </div>
      {!sent ? (
        <>
          <PasswordInput
            label={t("password")}
            name="password"
            type="password"
            required
            disabled={loading}
            autoComplete="new-password"
            className="w-full"
            {...form.getInputProps("password")}
          />
          <PasswordInput
            label={t("confirm-password")}
            name="password-confirm"
            type="password"
            required
            disabled={loading}
            autoComplete="new-password"
            className="w-full"
            {...form.getInputProps("password-confirm")}
          />
          <div className="w-full flex flex-row gap-2 mt-2 justify-between items-center">
            <Button loading={loading}>{t("reset-my-password")}</Button>
          </div>
        </>
      ) : (
        <>{t("success-reset-password-info")}</>
      )}
      <hr className="mt-4 mb-2 w-[60%] mx-auto" />
      <div className="w-full items-center text-sm text-center">
        <Link href="/" className="block hover:underline text-sm">
          {t("back-to-login-form")}
        </Link>
      </div>
    </form>
  );
}
