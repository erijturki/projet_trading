import { gql, useQuery } from "@apollo/client";
import Error from "@exiry/components/Error";
import { Card, Loader, LoadingOverlay } from "@mantine/core";
import EmailTemplatesCategories from "./EmailTemplatesCategories";
import TemplateComponent from "./Template";

interface Query {
  emailTemplates: EmailTemplate[];
  emailTemplateGlobalVariables: EmailTemplateGlobalVariable[];
}

export interface EmailTemplate {
  id: string;
  slug: string;
  isActive: boolean;
  category: EmailTemplateCategory;
  __typename: "EmailTemplate";
}

export interface EmailTemplateCategory {
  id: string;
  name: string;
  __typename: "EmailTemplateCategory";
}

export interface EmailTemplateGlobalVariable {
  name: string;
  value: string;
  description: string;
  __typename: "EmailTemplateGlobalVariable";
}

const EMAIL_TEMPLATES = gql`
  query EmailTemplates {
    emailTemplates {
      id
      slug
      isActive
      category {
        id
        name
      }
    }
    emailTemplateGlobalVariables {
      name
      value
      description
    }
  }
`;

export interface SortedTemplates extends EmailTemplateCategory {
  templates: EmailTemplate[];
}

function EmailTemplatesTable() {
  const { data, error, loading } = useQuery<Query>(EMAIL_TEMPLATES);

  const templates = data?.emailTemplates || [];

  const sortedTemplates = [] as SortedTemplates[];
  for (const template of templates) {
    if (sortedTemplates.some((el) => el.id === template.category.id)) {
      const index = sortedTemplates.findIndex(
        (el) => el.id === template.category.id
      );
      sortedTemplates[index].templates = [
        ...sortedTemplates[index].templates,
        template,
      ];
    } else {
      sortedTemplates.push({
        ...template.category,
        templates: [template],
      });
    }
  }

  if (error) {
    return <Error />;
  }

  return (
    <div className="flex gap-4">
      <Card
        padding="sm"
        className="w-1/5 overflow-visible relative flex flex-col gap-4"
      >
        <LoadingOverlay
          visible={loading}
          loader={<Loader color="blue" />}
          overlayBlur={2}
        />
        <EmailTemplatesCategories categories={sortedTemplates} />
      </Card>

      <Card
        padding="sm"
        className="overflow-visible flex gap-4 relative w-full"
      >
        <LoadingOverlay
          visible={loading}
          loader={<Loader color="blue" />}
          overlayBlur={2}
        />
        <TemplateComponent
          globalVars={data?.emailTemplateGlobalVariables || []}
        />
      </Card>
    </div>
  );
}

export default EmailTemplatesTable;
