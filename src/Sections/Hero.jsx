
function Hero() {
  return (
    <section
      id="home"
      className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-6 py-20 md:grid-cols-2 md:py-28"
    >
      {/* Left: Introduction */}
      <div>
        <p className="mb-4 text-xs font-medium tracking-widest text-primary uppercase">
          Software Developer & Creative Designer
        </p>

        <h1 className="mb-6 font-display text-2xl font-bold leading-tight md:text-4xl">
          Hello, I'm <span className="font-sans text-primary">Isaac Akerele</span>.
        </h1>

        <h2 className="mb-1 text-2xl font-semibold leading-tight text-primary md:text-3xl">
          I'm a developer who judges a book by its cover...
        </h2>
        <p className="mb-5 max-w-xl leading-relaxed text-text font-bold italic font-display">
          Because if the cover does not impress you, what else can?
        </p>

        <p className="mb-8 max-w-xl leading-relaxed text-muted">
          With a background in creative design and digital media, I'm
          developing my expertise in frontend development to create
          functional, intuitive and visually engaging digital products.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-4">
          <a
            href="#projects"
            className="rounded-lg bg-primary px-6 py-3 font-semibold text-background transition-colors hover:bg-white"
          >
            View My Work
          </a>

          <a
            href="#contact"
            className="rounded-lg border border-muted px-6 py-3 font-semibold text-text transition-colors hover:border-primary hover:text-primary"
          >
            Contact Me
          </a>
        </div>
      </div>

      {/* Right: Profile Photograph */}
      <div className="flex justify-center md:justify-end">
        <img
          src="/profile.png"
          alt="Isaac Akerele"
          className="aspect-square w-full max-w-md rounded-2xl border border-muted/20 object-cover"
        />
      </div>
    </section>
  );
}

export default Hero;
