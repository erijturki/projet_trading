import { ReactNode, useEffect, useState } from "react";

interface Props {
  children: ReactNode;
}

export default function ClientOnly(props: Props) {
  const [isLoaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(true);
  }, []);

  if (!isLoaded) return null;

  return <>{props.children}</>;
}
