import { Button, clsx } from "@mantine/core";
import { useTranslation } from "next-i18next";
import { useRouter, useSearchParams } from "next/navigation";

import { EmailTemplate } from "./EmailTemplatesTable";

interface Props {
  template: EmailTemplate;
}

function TemplateListItem({ template }: Props) {
  const { t } = useTranslation("emails");
  const router = useRouter();
  const params = useSearchParams();

  const slug = params.get("slug");
  const id = slug?.split("-")[0];

  const handleClick = () => {
    const slug = `/admin/email-templates/${template.id}-${template.slug}`;
    router.push(slug);
  };

  return (
    <Button
      id={"template-" + template.id}
      variant={id === template.id ? "light" : "subtle"}
      compact
      className={clsx("transition-colors h-min", {
        "line-through ": !template.isActive,
      })}
      classNames={{
        label: "text-xs  break-words whitespace-normal",
      }}
      onClick={handleClick}
    >
      {t(`slugs.${template.slug}`)}
    </Button>
  );
}
export default TemplateListItem;
