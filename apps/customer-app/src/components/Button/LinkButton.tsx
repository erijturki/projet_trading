import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import Button from "./Button";

export default function LinkButton({ href, ...others }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const link = (href || "").replace(
    /^(?:https?:\/\/)?(?:[^@\/\n]+@)?(?:www\.)?([^:\/?\n]+)/,
    ""
  );

  useEffect(() => {
    const handleStart = (url) => url !== link && setLoading(false);
    router.events.on("routeChangeStart", handleStart);
    return () => {
      router.events.off("routeChangeStart", handleStart);
    };
  });

  const handleClick = (e) => {
    e.preventDefault();
    setLoading(true);
    router.push(link);
  };

  return (
    <Button {...others} href={href} loading={loading} onClick={handleClick} />
  );
}
