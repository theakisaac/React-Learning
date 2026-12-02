
const projects = [
  {
    name: "Imperia",
    category: "Fashion & Lifestyle",
    description:
      "A fashion and tailoring eCommerce platform that combines online shopping, custom tailoring services and a curated space for style inspiration.",
    image: "/projects/imperia.png",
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
    image: "/projects/travelaa.png",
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
    image: "/projects/the-celebrant.png",
    features: [
      "Digital invitations and RSVP",
      "Cash gifting for celebrants",
      "Event outfit discovery",
      "Guest and event management",
    ],
  },
];

function Projects() {
  return (
    <section
      id="projects"
      className="border-t border-muted/10 px-6 py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl">

        {/* Section heading */}
        <div className="mb-14 text-center">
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
        </div>

        {/* Project cards */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">

          {projects.map((project) => (
            <article
              key={project.name}
              className="group overflow-hidden rounded-2xl border border-muted/20 bg-white/[0.02] transition-all duration-300 hover:-translate-y-2 hover:border-primary/50"
            >
              {/* Project image */}
              <div className="aspect-[16/10] overflow-hidden bg-white/[0.04]">
                <img
                  src={project.image}
                  alt={`${project.name} web application concept`}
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
                    Planned Project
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

                {/* Future project links */}
                <div className="border-t border-muted/20 pt-5">
                  <p className="text-sm text-muted">
                    GitHub repository and live demo links will be added
                    when the application is ready.
                  </p>
                </div>

              </div>
            </article>
          ))}

        </div>
      </div>
    </section>
  );
}

export default Projects;
