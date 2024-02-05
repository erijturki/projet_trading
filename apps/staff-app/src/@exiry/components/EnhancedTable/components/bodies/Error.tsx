import { Button, createStyles, Text, Title } from "@mantine/core";
import { IconForbid } from "@tabler/icons-react";
import clsx from "clsx";
import { useTranslation } from "next-i18next";
import { useOptions } from "../../context/OptionsContext";

const useStyles = createStyles((theme) => ({
  noData: {
    textAlign: "center",
    padding: `${theme.spacing.xl}px !important`,
    color:
      theme.colorScheme === "dark"
        ? theme.colors.dark[6]
        : theme.colors.gray[7],
    background:
      theme.colorScheme === "dark"
        ? theme.colors.dark[0]
        : theme.colors.gray[0],
  },
  noDataIcon: {
    display: "inline-flex",
    background:
      theme.colorScheme === "dark" ? theme.colors.dark[6] : theme.colors.red[1],
    borderRadius: "100%",
    color:
      theme.colorScheme === "dark" ? theme.colors.red[5] : theme.colors.red[5],
    marginBottom: `${theme.spacing.xl}px`,
    "& svg": {
      margin: `${theme.spacing.sm}px`,
    },
  },
  noDataTitle: {
    textTransform: "uppercase",
    fontWeight: 700,
    fontSize: "1.6em",
    marginBottom: `${theme.spacing.sm}px`,
  },
  noDataBody: {
    whiteSpace: "pre-line",
  },
}));

interface Props {
  colNumber: number;
}

function ErrorComponent({ colNumber }: Props) {
  const { options } = useOptions();

  const { t } = useTranslation();
  const { classes } = useStyles();

  return (
    <tr>
      <td className={classes.noData} colSpan={colNumber}>
        <div className="h-4" />
        <div className={clsx(classes.noDataIcon, "p-3 mb-4")}>
          <IconForbid size="4rem" />
        </div>
        <Title order={2} className={classes.noDataTitle}>
          {t("500.oops_error")}
        </Title>
        <Text className={classes.noDataBody}>
          {t("500.unexpected_error_desc")}
        </Text>
        <Text className={classes.noDataBody}>
          {t("500.error_presist_desc")}
        </Text>
        {typeof options.refetch === "function" && (
          <Button
            variant="subtle"
            color="blue"
            className="mt-7"
            onClick={() => options.refetch()}
          >
            {t("500.retry")}
          </Button>
        )}
        <div className="h-4" />
      </td>
    </tr>
  );
}

export default ErrorComponent;
