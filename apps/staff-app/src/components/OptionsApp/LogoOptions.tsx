import { useTranslation } from "next-i18next";

import { Loader, Text } from "@mantine/core";
import Image from "next/image";
import { useAuthContext } from "src/context/AuthContext";
import UpdateLogoButton from "./UpdateLogoButton";

export default function LogoOptions() {
  const { t } = useTranslation("options");
  const { lightLogo, darkLogo, loadingLogo, setDarkLogo, setLightLogo, mode } =
    useAuthContext();
  console.log(mode);
  return (
    <>
      <div>
        {loadingLogo ? (
          <Loader />
        ) : (
          <div className="grid grid-cols-2">
            <div>
              <Text className="text-xl font-thin mb-4">
                {t("i.light_modo_logo")}
              </Text>
              <div className="relative ">
                <Image
                  src={lightLogo}
                  alt={"Logo help kru"}
                  width={200}
                  height={200}
                />
                <UpdateLogoButton mode="light" setLogo={setLightLogo} />
              </div>
            </div>
            <div>
              <Text className="text-xl font-thin mb-4">
                {t("i.dark_modo_logo")}
              </Text>
              <div className="relative ">
                <Image
                  src={darkLogo}
                  alt={"Logo help kru"}
                  width={200}
                  height={400}
                />
                <UpdateLogoButton mode="dark" setLogo={setDarkLogo} />
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
