import { motion } from "motion/react";




const projects = [
  {
    name: "Imperia",
    category: "Fashion & Lifestyle",
    description:
      "A fashion and tailoring eCommerce platform that combines online shopping, custom tailoring services and a curated space for style inspiration.",
    image: "/projects/img_1.jpg",

     githubUrl: "https://github.com/yourusername/imperia",
  liveUrl: "https://imperia.com",

    features: [
      "Fashion discovery and inspiration",
      "Clothing and accessories shopping",
      "Custom tailoring services",
      "More exciting features",
    ],
  },
  {
    name: "Travelaa",
    category: "Travel & Discovery",
    description:
      "A travel discovery and comparison platform bringing multiple travel agencies and destinations together to help travellers make informed decisions.",
    image: "/projects/img_2.jpg",

         githubUrl: "https://github.com/yourusername/imperia",
  liveUrl: "https://imperia.com",


    features: [
      "Destination discovery and search",
      "Travel agency price comparison",
      "Travel success rate comparison",
      "Genuine traveller reviews",
    ],
  },
  {
    name: "The Celebrant",
    category: "Events & Celebrations",
    description:
      "An event invitation and celebration management platform designed to make organising and celebrating special occasions easier.",
    image: "/projects/img_3.jpg",

         githubUrl: "https://github.com/yourusername/imperia",
  liveUrl: "https://imperia.com",


    features: [
      "Digital invitations and RSVP",
      "Cash gifting for celebrants",
      "Event outfit discovery",
      "Guest and event management",
    ],
  },
];

function Projects() {

  const projectCardVariants = {
  hidden: {
    opacity: 0,
    y: 60,
    rotateX: 8,
    scale: 0.96,
  },

  visible: {
    opacity: 1,
    y: 0,
    rotateX: 0,
    scale: 1,

    transition: {
      duration: 0.9,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

  return (
    <section
      id="projects"
      className="border-t border-muted/10 px-6 py-10 md:py-10"
    >
      <div className="mx-auto max-w-6xl">

        {/* Section heading */}
        <motion.div
  initial={{
    opacity: 0,
    y: 30,
    filter: "blur(10px)",
  }}
  whileInView={{
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
  }}
  viewport={{ once: true, amount: 0.3 }}
  transition={{
    duration: 0.1,
    ease: [0.22, 1, 0.36, 1],
  }}
  className="mb-10 text-center"
>

          <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-primary">
            What I'm building
          </p>

          <h2 className="font-display text-4xl font-bold text-text md:text-5xl">
            Ideas into Impact<span className="text-primary">.</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-8 text-muted">
            Digital products driven by curiosity, creativity and a desire
            to solve real-world problems.
          </p>
        </motion.div>

        {/* Project cards */}
        <div className="group overflow-hidden rounded-xl border border-muted/20 bg-white/5 p-5 transition-all duration-500 ease-out hover:-translate-y-2 hover:border-primary/60 hover:shadow-[0_12px_40px_rgba(56,189,248,0.12)]">

          {projects.map((project) => (
            
            <motion.article
              key={project.name}
  variants={projectCardVariants}
  initial="hidden"
  whileInView="visible"
  viewport={{ once: true, amount: 0.2 }}
  style={{ transformPerspective: 1000 }}
              className="group overflow-hidden rounded-2xl border border-muted/20 bg-white/[0.02] transition-all duration-300 hover:-translate-y-2 hover:border-primary/50"
            >
              {/* Project image */}
              <div
   className="aspect-[16/10] overflow-hidden transition-transform duration-700 ease-out group-hover:scale-110 bg-white/[0.04]">
                <img
                  src={project.image}
                  alt={`${project.name} web application concept`}
                  loading="lazy"
                  
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Project information */}
              <div className="p-6">

                <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                  <span className="text-xs font-medium uppercase tracking-wider text-primary">
                    {project.category}
                  </span>

                  <span className="rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                    Featured Project
                  </span>
                </div>

                <h3 className="mb-3 font-display text-2xl font-bold text-text">
                  {project.name}
                </h3>

                <p className="mb-6 text-sm leading-7 text-muted">
                  {project.description}
                </p>

                {/* Project features */}
                <div className="mb-7">
                  <p className="mb-4 text-sm font-semibold text-text">
                    Key Features
                  </p>

                  <ul className="space-y-3">
                    {project.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-3 text-sm text-muted"
                      >
                        <span className="mt-0.5 text-primary">✓</span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>



                {/* Project Links - Activate when project is completed */}


<div className="flex gap-4 border-t border-muted/20 pt-5">

  <a
    href={project.githubUrl}
    target="_blank"
    rel="noopener noreferrer"
    className="flex-1 rounded-lg border focus-visible:outline-2
focus-visible:outline-offset-4
focus-visible:outline-primary border-muted px-4 py-3 text-center text-sm font-semibold text-text transition-colors hover:border-primary hover:text-primary"
  >
    GitHub
  </a>

  <a
    href={project.liveUrl}
    target="_blank"
    rel="noopener noreferrer"
    className="flex-1 rounded-lg bg-primary px-4 py-3 text-center text-sm font-semibold text-background transition-colors hover:bg-white"
  >
    Live Demo
  </a>

</div> 




              </div>
            </motion.article>
          ))}

        </div>
      </div>
    </section>
  );
}

export default Projects;
