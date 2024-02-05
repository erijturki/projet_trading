import useAccess from "@exiry/hooks/useAccess";
import { ComponentType, FC } from "react";

interface AuthPayload {
  slug: string;
  scope?: string | string[];
}

function withAccess<P extends object>(
  Component: ComponentType<P>,
  auth: AuthPayload
): FC<P> {
  return function WithAccessHOC(props: P) {
    const { checkAccess } = useAccess();
    const canAccess = checkAccess(auth.slug, auth.scope);
    if (!canAccess) return null;
    return <Component {...(props as P)} />;
  };
}

export default withAccess;
