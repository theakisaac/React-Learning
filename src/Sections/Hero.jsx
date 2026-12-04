import TypingText from  "../Component/TypingText";
import Button from "../Component/Button";
import { motion } from "motion/react";


function Hero() {

  const containerVariants = {
  hidden: {
    opacity: 0,
  },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 25,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 2,
      ease: "easeOut",
    },
  },
};


  return (
    <section
      id="home"
      className="mx-auto grid max-w-6xl grid-cols-1 animated-gradient bg-[radial-gradient(ellipse_at_20%_30%,_#164b6b_0%,_#061522_65%)] px-6 py-20 md:py-28 items-center gap-12 py-15 md:grid-cols-2 md:py-15"
    >
      {/* Left: Introduction */}

      <motion.div
  variants={containerVariants}
  initial="hidden"
  animate="visible"
  >
        {/* <p className="mb-4 text-xs font-medium tracking-widest text-primary uppercase">
          Software Developer & Creative Designer
        </p> */}

        <motion.p  variants={itemVariants} className="mb-1 font-display text-base font-bold leading-tight md:text-2xl">
          Hello, I'm <span className="font-sans text-primary">Isaac Akerele</span>.
        </motion.p>

         <TypingText />
         
       <motion.h2  variants={itemVariants} className="bg-gradient-to-r from-primary to-blue-400 bg-clip-text text-3xl font-semibold text-transparent md:text-4xl">
          A developer who judges a book by its cover...
        </motion.h2>
        <motion.p  variants={itemVariants} className="mb-5 text-sm max-w-xl leading-relaxed text-text font-bold italic font-display md:text-md">
          Because if the cover does not impress you, what else can?
        </motion.p>

        <motion.p  variants={itemVariants} className="mb-6 text-sm max-w-xl leading-relaxed text-muted">
          A self-taught Software Developer, with a background in Creative Design and Digital Marketing. I make
          functional, intuitive and visually engaging digital products that create a balance between user needs and business goals.
        </motion.p>
       

        {/* Action Buttons */}
        

<motion.div  variants={itemVariants} className="flex flex-wrap gap-4">
  <Button href="#projects">
    View My Work
  </Button>

  <Button href="#contact" variant="secondary">
    Contact Me
  </Button>
</motion.div>


      </motion.div>

      {/* Right: Profile Photograph */}
      <motion.div 
      initial={{ opacity: 0, y: 30 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 2, ease: "easeOut" }}
   className="flex justify-center md:justify-end">
        <img
          src="./IMG_3833.jpeg"
          alt="Isaac Akerele"
          className="aspect-square w-full max-w-md rounded-2xl border border-muted/20 object-cover"
        />
      </motion.div>
    </section>
  );
}

export default Hero;
