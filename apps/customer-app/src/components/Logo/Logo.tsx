import Image, { ImageProps } from "next/image";

interface LogoProps extends Partial<ImageProps> {
  width: number;
  height: number;
  dark?: boolean;
}

export default function Logo(props: LogoProps) {
  const { width, height, dark, ...rest } = props;
  return (
    <Image
      {...rest}
      src={
        dark === false ? "/assets/images/logo.png" : "/assets/images/logo.png"
      }
      alt={"Logo HELP KRU"}
      width={width}
      height={height}
    />
  );
}
