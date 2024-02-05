import { Loader } from "@mantine/core";
import Image, { ImageProps } from "next/image";
import { useAuthContext } from "src/context/AuthContext";

interface LogoProps extends Partial<ImageProps> {
  width: number;
  height: number;
  dark?: boolean;
}

export default function Logo(props: LogoProps) {
  const { width, height, ...rest } = props;
  const { lightLogo, darkLogo, loadingLogo, mode } = useAuthContext();

  return (
    <div>
      {loadingLogo ? (
        <Loader />
      ) : (
        <Image
          {...rest}
          src={mode === "light" ? lightLogo : darkLogo}
          alt={"Logo help kru"}
          width={width}
          height={height}
        />
      )}
    </div>
  );
}
