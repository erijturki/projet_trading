import { useAuthContext } from "src/context/AuthContext";

/**
 * Check if user has Scope
 */
export default function useAccess() {
  // Get the store data
  const { user, scopeGroups, loading } = useAuthContext();
  console.log({ scopeGroups });
  const checkAccess = (slug: string, scope?: string | string[]) => {
    // Init the objection
    const toCheckScopes: string[] = [];
    if (!loading && user?.isAdmin) {
      return true;
    }
    if (!scope) {
      toCheckScopes.push(...["view", "viewOwn"]);
    } else {
      if (typeof scope === "string") toCheckScopes.push(scope);
      else if (Array.isArray(scope)) toCheckScopes.push(...scope);
    }

    if (!user || toCheckScopes.length === 0) return false;

    if (slug === "login") return true;

    const scopeGroup = scopeGroups.find((privilege) => privilege.slug === slug);

    if (!scopeGroup) return false;

    for (const scope of toCheckScopes) {
      const _scope = scopeGroup.scopes.find((item) => item.slug === scope);
      if (_scope?.granted === true) return true;
    }

    return false;
  };

  return { checkAccess };
}
