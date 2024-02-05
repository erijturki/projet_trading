import { Carousel } from "@mantine/carousel";
import { Text, Title } from "@mantine/core";
import clsx from "clsx";
import Image from "next/image";
import classes from "./LoginCarousel.module.scss";

interface Props {
  title: string;
  description: string;
  src: string;
  width: number;
  height: number;
}

export default function Slide(props: Props) {
  return (
    <Carousel.Slide className="pt-8 px-8 max-w-full">
      <div className={clsx(classes["slide-bg"])}>
        <div className="text-center text-white lg:hidden">
          <Title order={2}>{props.title}</Title>
          <Text className="text-sm mt-1 lg:mt-2 opacity-60 max-w-md mx-auto">
            {props.description}
          </Text>
        </div>
        <Image
          src={props.src}
          alt={props.title}
          className="mt-3 md:mt-8 lg:mt-14 lg:pt-20 md:max-w-md lg:max-w-lg xl:max-w-2xl mx-auto"
          width={props.width}
          height={props.height}
        />
      </div>
      <div className="text-center text-white hidden lg:block my-12">
        <Title order={2}>{props.title}</Title>
        <Text className="text-sm mt-1 lg:mt-2 opacity-60 max-w-md mx-auto">
          {props.description}
        </Text>
      </div>
    </Carousel.Slide>
  );
}
