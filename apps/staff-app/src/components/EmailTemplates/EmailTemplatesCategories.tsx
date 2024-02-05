import { List, ThemeIcon } from "@mantine/core";
import { IconFolder } from "@tabler/icons-react";
import { useTranslation } from "next-i18next";
import { useSearchParams } from "next/navigation";
import { useRouter } from "next/router";
import { SortedTemplates } from "./EmailTemplatesTable";
import TemplateListItem from "./TemplateListItem";

interface Props {
  categories: SortedTemplates[];
}

function EmailTemplatesCategories({ categories }: Props) {
  const { t } = useTranslation("emails");

  const params = useSearchParams();
  const slug = params.get("slug");
  const router = useRouter();
  if (categories.length >= 1 && !slug) {
    const firstTemplate = categories[0].templates[0];
    const slug = `/admin/email-templates/${firstTemplate.id}-${firstTemplate.slug}`;
    router.push(slug);
  }
  const templatesIds = ["17"];

  return (
    <>
      {categories.map((category) => (
        <List key={category.id} spacing="xs" size="sm">
          <List.Item
            icon={
              <ThemeIcon color="blue" size={24} radius="sm">
                <IconFolder size="1rem" />
              </ThemeIcon>
            }
            className="font-bold text-sm"
          >
            {t(`categorySlugs.${category.name}`)}
          </List.Item>

          {category.templates.map((template) =>
            !templatesIds.includes(template.id) ? (
              <TemplateListItem key={template.id} template={template} />
            ) : null
          )}
        </List>
      ))}
    </>
  );
}

export default EmailTemplatesCategories;
