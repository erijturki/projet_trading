import { useRouter } from "next/router";
import { ReactNode } from "react";
import Footer from "./Footer";
import Header from "./Header";

interface MainLayoutProps {
  children: ReactNode;
}

function MainLayout({ children }: MainLayoutProps) {
  const router = useRouter();
  const showHeader = !router.pathname.includes("/auth");
  return (
    <>
      {showHeader && <Header />}
      <main className="flex-1">{children}</main>
      {showHeader && <Footer />}
    </>
  );
}

export default MainLayout;
