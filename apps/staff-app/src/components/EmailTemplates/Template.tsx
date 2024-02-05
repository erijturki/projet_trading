import { gql, useQuery } from "@apollo/client";
import Error from "@exiry/components/Error";
import { Button, Collapse, Loader, LoadingOverlay } from "@mantine/core";
import { useTranslation } from "next-i18next";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { MdExpandMore } from "react-icons/md";
import TemplateContentForm from "./ContentForm";
import { EmailTemplateGlobalVariable } from "./EmailTemplatesTable";
import TemplateStatus from "./TemplateStatus";
import TemplateVariable from "./TemplateVariable";

interface Query {
  emailTemplate: EmailTemplate;
}

export interface EmailTemplate {
  id: string;
  slug: string;
  isActive: boolean;
  variables: Variable[];
  category: Category;
  contents: Content[];
}

export interface Variable {
  name: string;
  description: string;
}

export interface Category {
  id: string;
  name: string;
}

export interface Content {
  id: string;
  body: string;
  isPlainText: boolean;
  language: string;
  subject: string;
  fromName: string;
}

const EMAIL_TEMPLATE = gql`
  query emailTemplates($id: ID!) {
    emailTemplate(id: $id) {
      id
      slug
      isActive
      variables {
        name
        description
      }
      category {
        id
        name
      }
      contents {
        id
        body
        isPlainText
        language
        subject
        fromName
      }
    }
  }
`;

interface Props {
  globalVars: EmailTemplateGlobalVariable[];
}

const langues = ["fr_FR", "en_US"];

function TemplateComponent(props: Props) {
  const { t } = useTranslation("emails");
  const params = useSearchParams();
  const slug = params.get("slug");
  const [expand, setExpanded] = useState([true]);
  const id = slug?.split("-")[0];
  const { data, error, loading, refetch } = useQuery<Query>(EMAIL_TEMPLATE, {
    variables: { id },
    skip: !id,
  });

  // Aliases
  const template = data?.emailTemplate || null;
  const variables = template?.variables || [];
  const handleExpandClick = (i) => {
    const expandTab = [...expand];
    expandTab[i] = !expandTab[i];
    setExpanded(expandTab);
  };

  if (error) {
    return <Error retry={refetch} />;
  }

  return (
    <>
      <LoadingOverlay
        visible={loading}
        loader={<Loader color="blue" />}
        overlayBlur={2}
      />
      <div className="flex flex-col gap-3 flex-1 relative">
        <TemplateStatus template={template} />
        {langues.map((language, i) => {
          const content = template?.contents.find(
            (content) => content.language === language
          );
          return (
            <div className="border rounded-8 border-gray" key={language}>
              <Button
                onClick={() => handleExpandClick(i)}
                variant="outline"
                className="w-full"
                rightIcon={<MdExpandMore size="0.9rem" />}
              >
                {t("show_template")} {t(language).toLocaleLowerCase()}
              </Button>
              <Collapse in={expand[i]}>
                <TemplateContentForm
                  content={content}
                  language={language}
                  templateSlug={template?.slug}
                />
              </Collapse>
            </div>
          );
        })}
      </div>
      {(variables || props.globalVars) && (
        <div className="w-1/5 flex flex-col gap-1 sticky top-0 self-start">
          {variables && (
            <div className="flex flex-col gap-1">
              <h3 className="font-bold">{t("available_dynamic_fields")}</h3>
              {variables.map((variable, index) => (
                <TemplateVariable key={index} variable={variable} />
              ))}
            </div>
          )}
          {props.globalVars && (
            <div className="flex flex-col gap-1">
              <h3 className="font-bold">{t("available_global_fields")}</h3>
              {props.globalVars.map((variable, index) => (
                <TemplateVariable key={index} variable={variable} />
              ))}
            </div>
          )}
        </div>
      )}
    </>
  );
}

export default TemplateComponent;
