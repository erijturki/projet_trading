import { Carousel } from "@mantine/carousel";
import Image from "next/image";

interface Props {
  src: string;
  width: number;
  height: number;
}

export default function Slide(props: Props) {
  return (
    <Carousel.Slide className="pt-8 md:pt-0 px-8 max-w-full">
      <Image
        src={props.src}
        alt={"image login"}
        className="md:max-w-md lg:max-w-lg xl:max-w-2xl mx-auto"
        width={props.width}
        height={props.height}
      />
    </Carousel.Slide>
  );
}
