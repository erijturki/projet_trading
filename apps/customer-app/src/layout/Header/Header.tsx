import UserMenuButton from "@app/components/UserMenu/Button";
import clsx from "clsx";
import Link from "next/link";
import Logo from "../../components/Logo";
import NavigationMenu from "../../components/Nav";
import classes from "./Header.module.scss";

function HomeHeroSection(props) {
  return (
    <header
      className={clsx(
        "w-full sticky top-0 z-10 bg-gray-800 shadow-[0_4px_30px_rgb(0,0,0,0.05)] backdrop-blur-[9px]  border-b border-b-slate-300",
        classes.root
      )}
    >
      <div className="container ">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center justify-between flex-1 md:justify-start md:w-auto">
            <Link
              href="/dashboard"
              className="md:w-36 items-center block w-[120px] xl:w-[132px]"
            >
              <Logo priority={true} width={136} height={35} dark={false} />
            </Link>
            {<NavigationMenu {...props} />}
          </div>
          <UserMenuButton />
        </div>
      </div>
    </header>
  );
}

export default HomeHeroSection;
