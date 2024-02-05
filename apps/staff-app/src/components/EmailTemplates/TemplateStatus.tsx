import { gql, useMutation } from "@apollo/client";
import { Switch } from "@mantine/core";

import { useTranslation } from "next-i18next";
import { AiOutlineCheckCircle } from "react-icons/ai";
import { IoCloseCircleOutline } from "react-icons/io5";
import { EmailTemplate } from "./Template";

const TOGGLE_EMAIL_STATUS = gql`
  mutation toggleEmailTemplateStatus($templateSlug: String!) {
    toggleEmailTemplateStatus(templateSlug: $templateSlug) {
      id
      isActive
    }
  }
`;

interface Props {
  template: EmailTemplate;
}

export default function TemplateStatus(props: Props) {
  const { template } = props;
  const { t } = useTranslation("emails");

  const [toggle, { loading }] = useMutation(TOGGLE_EMAIL_STATUS);

  const handleChange = () => {
    toggle({ variables: { templateSlug: template.slug } }).catch((error) => {
      console.error(error);
    });
  };

  return (
    <>
      <div className="font-bold justify-end flex gap-2 flex-wrap ">
        {template?.isActive ? (
          <AiOutlineCheckCircle color="green" size={25} />
        ) : (
          <IoCloseCircleOutline color="red" size={25} />
        )}
        {t(`template_status_${template?.isActive ? "ok" : "ko"}`)}
        <Switch
          checked={template?.isActive}
          onChange={handleChange}
          name="checkedA"
          disabled={loading}
          color={template?.isActive ? "green" : "red"}
        />
      </div>
    </>
  );
}
