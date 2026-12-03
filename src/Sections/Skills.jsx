
import {
  SiHtml5,
  SiJavascript,
  SiReact,
  SiTailwindcss,
  SiNodedotjs,
  SiExpress,
  SiFigma,
  SiExpo,
} from "react-icons/si";

import {
  FaDatabase,
  FaPenRuler,
  FaPalette,
  FaPhotoFilm,
  FaLightbulb,
  FaMobileScreenButton,
  FaPenNib,
  FaImage,
  FaCode
} from "react-icons/fa6";

function Skills() {
  const skillGroups = [
    {
      title: "Full-Stack Development",
      description:
        "Building responsive web experiences and developing the skills to work across frontend and backend technologies.",
      skills: [
        { name: "HTML5", Icon: SiHtml5, color: "#E34F26" },
        { name: "CSS3", Icon: FaCode, color: "#1572B6" },
        { name: "JavaScript", Icon: SiJavascript, color: "#F7DF1E" },
        { name: "React", Icon: SiReact, color: "#61DAFB" },
        { name: "Tailwind CSS", Icon: SiTailwindcss, color: "#06B6D4" },
        { name: "Node.js", Icon: SiNodedotjs, color: "#339933" },
        { name: "Express.js", Icon: SiExpress, color: "#F5F9FF" },
        { name: "Databases", Icon: FaDatabase, color: "#47A248" },
      ],
    },
    {
      title: "Design & Creativity",
      description:
        "Combining visual storytelling, design thinking and user experience to create engaging digital products.",
      skills: [
        { name: "Figma", Icon: SiFigma, color: "#F24E1E" },
        { name: "Photoshop", Icon: FaImage, color: "#31A8FF" },
        { name: "Illustrator", Icon: FaPenNib, color: "#FF9A00" },
        { name: "UI/UX Design", Icon: FaPenRuler, color: "#38BDF8" },
        { name: "Graphic Design", Icon: FaPalette, color: "#38BDF8" },
        { name: "Visual Storytelling", Icon: FaPhotoFilm, color: "#38BDF8" },
        { name: "Creative Direction", Icon: FaLightbulb, color: "#38BDF8" },
      ],
    },
    {
      title: "Mobile App Development",
      description:
        "Exploring mobile development and building towards creating intuitive cross-platform applications.",
      skills: [
        { name: "React Native", Icon: SiReact, color: "#61DAFB" },
        { name: "JavaScript", Icon: SiJavascript, color: "#F7DF1E" },
        { name: "Expo", Icon: SiExpo, color: "#F5F9FF" },
        { name: "Mobile UI Design", Icon: FaMobileScreenButton, color: "#38BDF8" },
      ],
    },
  ];

  return (
    <section
      id="skills"
      className="border-t border-muted/10 px-6 py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl">

        {/* Section heading */}
        <div className="mb-14">
          <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-primary">
            What I work with
          </p>

          <h2 className="font-display text-4xl font-bold text-text md:text-5xl">
            Skills & Expertise<span className="text-primary">.</span>
          </h2>

          <p className="mt-5 max-w-2xl leading-8 text-muted">
            A combination of technical skills and creative experience
            that shapes how I approach building digital products.
          </p>
        </div>

        {/* Skill cards */}
        <div className="group rounded-xl border border-muted/20 bg-white/5 p-6 transition-all duration-300 ease-out hover:-translate-y-1 hover:border-primary/50 hover:bg-primary/5 hover:shadow-[0_8px_25px_rgba(56,189,248,0.08)]">
          {skillGroups.map((group) => (
            <div
              key={group.title}
              className="rounded-xl border border-muted/20 bg-white/2 p-7 transition-colors hover:border-primary/50"
            >
              <h3 className="mb-4 text-xl font-semibold text-text">
                {group.title}
              </h3>

              <p className="mb-8 text-sm leading-7 text-muted">
                {group.description}
              </p>

              <div className="flex flex-wrap gap-5">
                {group.skills.map((skill) => {
                  const Icon = skill.Icon;

                  return (
                    <div
                      key={skill.name}
                      title={skill.name}
                      aria-label={skill.name}
                      className="flex h-14 w-14 items-center justify-center rounded-lg border border-muted/10 bg-white/3 transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:bg-white/6"
                    >
                      <Icon
                        size={30}
                        color={skill.color}
                        aria-hidden="true"
                      />
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Skills;
