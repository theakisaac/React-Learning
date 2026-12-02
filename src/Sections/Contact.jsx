
function Contact() {
  return (
    <section
      id="contact"
      className="border-t border-muted/10 px-6 py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl">

        <div className="mx-auto max-w-3xl text-center">

          {/* Section heading */}
          <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-primary">
            Let's connect
          </p>

          <h2 className="font-display text-4xl font-bold leading-tight text-text md:text-5xl">
            Have an idea?
            <br />
            Let's make it happen<span className="text-primary">.</span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl leading-8 text-muted">
            Whether you have an exciting project, a collaboration in mind,
            or an opportunity to discuss, I'd love to hear from you.
            Let's connect and create something meaningful.
          </p>

          {/* Contact CTA */}
          <div className="mt-10">
            <a
              href="mailto:YOUR_EMAIL_ADDRESS"
              className="inline-flex items-center justify-center rounded-lg bg-primary px-8 py-4 font-semibold text-background transition-all duration-300 hover:-translate-y-1 hover:bg-white"
            >
              Get In Touch
              <span className="ml-3 text-xl">↗</span>
            </a>
          </div>

          {/* Social links */}
          <div className="mt-14 border-t border-muted/20 pt-8">

            <p className="mb-6 text-sm text-muted">
              You can also find me here
            </p>

            <div className="flex flex-wrap justify-center gap-8">

              <a
                href="https://github.com/theakisaac"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium text-muted transition-colors hover:text-primary"
              >
                GitHub ↗
              </a>

              <a
                href="https://www.behance.net/theakisaac"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium text-muted transition-colors hover:text-primary"
              >
                Behance ↗
              </a>

              {/* Add LinkedIn when ready */}
              {/*
              <a
                href="YOUR_LINKEDIN_URL"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium text-muted transition-colors hover:text-primary"
              >
                LinkedIn ↗
              </a>
              */}

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Contact;
