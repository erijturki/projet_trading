import { Carousel } from "@mantine/carousel";
import clsx from "clsx";
import { motion } from "framer-motion";
import Slide from "./Slide";

interface Props {
  className?: string;
}

const slides = [
  {
    src: "/assets/images/login-timdesk-agent-1.png",
  },
  {
    src: "/assets/images/login-timdesk-agent-2.png",
  },
];

export default function LoginCarousel(props: Props) {
  const isBig =
    ((typeof window !== "undefined" && window.innerWidth) || 0) >= 1024;

  const attr = isBig ? "x" : "y";

  const variants = {
    animate: { x: 0, y: 0, opacity: 1 },
    exit: (attr: "x" | "y") => {
      if (attr === "x") return { x: "100%", y: 0, opacity: 0 };
      return { y: "-100%", x: 0, opacity: 0 };
    },
  };

  return (
    <motion.div
      key="login-carousel"
      initial="exit"
      animate="animate"
      exit="exit"
      custom={attr}
      variants={variants}
      transition={{ duration: 0.2 }}
      className={clsx(
        "bg-blue-timsoft lg:flex lg:items-center lg:pb-12",
        props.className
      )}
    >
      <Carousel
        mx="auto"
        slideGap="xs"
        controlsOffset="xs"
        loop
        withControls={false}
        withIndicators
        className="w-full"
      >
        {slides.map((slide, index) => (
          <Slide key={index} src={slide.src} width={1200} height={708} />
        ))}
      </Carousel>
    </motion.div>
  );
}
