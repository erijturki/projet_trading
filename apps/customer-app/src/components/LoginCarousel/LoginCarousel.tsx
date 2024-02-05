import { Carousel } from "@mantine/carousel";
import clsx from "clsx";
import { motion } from "framer-motion";
import Slide from "./Slide";

interface Props {
  className?: string;
}

const slides = [
  {
    title: "Retail",
    desc: "Intégrez les nouveaux usages et parcours clients omnicanaux : web, store, mobile Offrez à vos consommateurs une expérience shopping unifiée et personnalisée avec nos solutions Retail.",
    src: "/assets/slides/retail.svg",
  },
  {
    title: "Paie",
    desc: "Tout savoir sur Cegid HR Sprint Concentrez-vous sur le cœur de votre métier et laissez-le reste à Cegid HR Sprint.",
    src: "/assets/slides/paie.svg",
  },
  {
    title: "Manufacturing",
    desc: "Des solutions à la pointe de la technologie pour donner de l'élan à votre activité Vous pouvez vous équiper d'une solution intelligente qui assure simultanément des fonctionnalités de base et les fonctionnalités avancées pour piloter sereinement vos projets !",
    src: "/assets/slides/manufacturing.svg",
  },
  {
    title: "Fashion",
    desc: "Optez pour l'ERP Fashion de Cegid dédié à l'industrie de la mode et du textile Découvrez un peu plus sur Cegid ORLI!",
    src: "/assets/slides/fashion.svg",
  },
  {
    title: "Développement spécifique",
    desc: "Pour concrétiser vos démarches de transformation digitale, nous vous accompagnons avec la technologie… pas à pas vers l’innovation",
    src: "/assets/slides/developpement-specifique.svg",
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
          <Slide
            key={index}
            title={slide.title}
            description={slide.desc}
            src={slide.src}
            width={1200}
            height={708}
          />
        ))}
      </Carousel>
    </motion.div>
  );
}
