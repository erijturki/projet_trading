import { Button, clsx, createStyles, Text, Title } from "@mantine/core";
import { IconServer } from "@tabler/icons-react";
import { useTranslation } from "next-i18next";

const useStyles = createStyles((theme) => ({
  noData: {
    textAlign: "center",
    color:
      theme.colorScheme === "dark"
        ? theme.colors.dark[6]
        : theme.colors.gray[7],
  },
  noDataIcon: {
    display: "inline-flex",
    borderRadius: "100%",
    color:
      theme.colorScheme === "dark"
        ? theme.colors.blue[5]
        : theme.colors.blue[5],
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
  refetch?: () => void;
  noBackground?: boolean;
}

function NoDataComponent(props: Props) {
  const { t } = useTranslation();
  const { classes } = useStyles();

  return (
    <div
      className={clsx(classes.noData, {
        "bg-gray-50/20": props.noBackground !== true,
      })}
    >
      <div className="h-4" />
      <div className={clsx(classes.noDataIcon, "bg-primary-100 p-3 mb-4")}>
        <IconServer size="4rem" className="text-primary-500" />
      </div>
      <Title align="center" order={2} className={classes.noDataTitle}>
        {t("no_data")}
      </Title>
      <Text align="center" className={classes.noDataBody}>
        {t("no_data_body")}
      </Text>
      {typeof props.refetch === "function" && (
        <Button
          variant="subtle"
          className="mt-5"
          onClick={() => props.refetch()}
        >
          {t("500.retry")}
        </Button>
      )}
      <div className="h-4" />
    </div>
  );
}

export default NoDataComponent;
