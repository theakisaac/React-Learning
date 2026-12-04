import { motion } from "motion/react";



function About() {
  return (
    <section
      id="about"
      className="border-t border-muted/10 px-6 py-10 md:py-28"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-5 md:grid-cols-2 md:items-center">

        {/* Left: Section Introduction */}
          <motion.div 
          initial={{ opacity: 0, x: -60 }}
  whileInView={{ opacity: 1, x: 0 }}
  viewport={{ once: true, amount: 0.4 }}
  transition={{ duration: 2, ease: "easeOut" }}
  >
          <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-primary">
            Get to know me
          </p>

          <h2 className="font-display text-3xl font-bold text-text md:text-5xl">
            About Me<span className="text-primary">.</span>
          </h2>
        </motion.div>

        {/* Right: About Description */}
        <motion.div
        initial={{ opacity: 0, x: 40 }}
  whileInView={{ opacity: 1, x: 0 }}
  viewport={{ once: true, amount: 0.4 }}
  transition={{ duration: 2, ease: "easeOut" }}
>
          <p className="mb-4 text-1xl leading-relaxed text-text">
Great code means nothing if it doesn't solve problems.
          </p>

          <p className="mb-5 text-1xl leading-relaxed text-muted">
           
My journey into software development started on the other side of the screen. With a background in Creative Design and Digital Marketing, I've spent years immersed in visual storytelling, user psychology and the art of creating meaningful brand experiences.          </p>

          <p className="mb-5 text-1xl leading-relaxed text-muted">
            Now, as a self-taught developer, I bring that creative perspective into technology, bridging the gap between aesthetic precision and technical execution. I'm focused on building fast, intuitive and purposeful web applications where great design is only the beginning of the story.
          </p>

          <p className="mb-5 text-1xl leading-relaxed text-muted">
            I believe the best digital experiences don't just look good; they work beautifully, solve real problems and leave a lasting impression.
          </p>
        </motion.div>

      </div>
    </section>
  );
}

export default About;
