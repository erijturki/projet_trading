import { Box, Card, createStyles } from "@mantine/core";
import { useTranslation } from "next-i18next";
import Link from "next/link";

const useStyles = createStyles((theme) => ({
  link: {
    ...theme.fn.focusStyles(),
    display: "block",
    textDecoration: "none",
    color: theme.colorScheme === "dark" ? theme.colors.dark[0] : theme.black,
    lineHeight: 1.2,
    fontSize: theme.fontSizes.sm,
    padding: theme.spacing.xs,
    borderTopRightRadius: theme.radius.sm,
    borderBottomRightRadius: theme.radius.sm,
    borderLeft: `1px solid ${
      theme.colorScheme === "dark" ? theme.colors.dark[4] : theme.colors.gray[3]
    }`,

    "&:hover": {
      backgroundColor:
        theme.colorScheme === "dark"
          ? theme.colors.dark[6]
          : theme.colors.gray[0],
    },
  },

  linkActive: {
    fontWeight: 500,
    borderLeftColor:
      theme.colors[theme.primaryColor][theme.colorScheme === "dark" ? 6 : 7],
    color:
      theme.colors[theme.primaryColor][theme.colorScheme === "dark" ? 2 : 7],

    "&, &:hover": {
      backgroundColor:
        theme.colorScheme === "dark"
          ? theme.fn.rgba(theme.colors[theme.primaryColor][9], 0.25)
          : theme.colors[theme.primaryColor][0],
    },
  },
}));

interface Props {
  groups: string[];
  active: string;
}

export function OptionsGroups({ groups, active }: Props) {
  const { t } = useTranslation("options");
  const { classes, cx } = useStyles();

  return (
    <Card p="xs" pl="0" className="lg:min-w-[12rem]">
      {groups.map((group) => (
        <Box<typeof Link>
          component={Link}
          href={`/admin/options/${group}`}
          key={group}
          className={cx(classes.link, {
            [classes.linkActive]: active === group,
          })}
        >
          {t(`groups.${group}`)}
        </Box>
      ))}
    </Card>
  );
}
