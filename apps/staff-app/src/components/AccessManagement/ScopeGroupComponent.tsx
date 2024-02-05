import { useTranslation } from "next-i18next";
import ScopeCheckBox from "./ScopeCheckBox";

export interface ScopeGroup {
  id: string;
  name: string;
  slug: string;
  scopes: Scope[];
}

export interface Scope {
  id: string;
  slug: string;
  granted: boolean;
  nameEn: string;
  nameFr: string;
}

interface Props {
  scopeGroup: ScopeGroup;
  loading: boolean;
  roleId: string;
}

export default function ScopeGroupComponent(props: Props) {
  const { scopeGroup } = props;
  const scopeList = scopeGroup.scopes || [];
  const { t } = useTranslation("accesses");

  return (
    <div>
      <div className="font-bold mb-2">{t("slugs." + scopeGroup.slug)}</div>
      <div className="flex flex-col gap-1">
        {scopeList.map((scope) => (
          <ScopeCheckBox {...props} scope={scope} key={scope.id} />
        ))}
      </div>
    </div>
  );
}
