import { motion } from "motion/react";



function Contact() {
  return (
    <section
      id="contact"
      
  className="border-t border-muted/10 px-6 py-15 md:py-28"
    >
      <motion.div initial={{ opacity: 0, y: -40 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true, amount: 0.4 }}
  transition={{ duration: 1, ease: "easeOut" }}
   className="mx-auto grid max-w-6xl grid-cols-1 gap-14 md:grid-cols-2 md:items-start">

        {/* Left Column: Contact Introduction */}
        <div>
          <p className="mb-1 text-sm font-semibold uppercase tracking-widest text-primary">
            Let's connect
          </p>

          <h2 className="font-display text-4xl font-bold leading-tight text-text md:text-5xl">
            Have an idea?
            <br />
            Let's make it happen<span className="text-primary">.</span>
          </h2>

          <p className="mt-6 max-w-xl leading-8 text-muted">
            Whether you have an exciting project, a collaboration in mind,
            or an opportunity to discuss, I'd love to hear from you.
            Let's connect and create something meaningful.
          </p>

          {/* Contact CTA */}
          <div className="mt-7">
            <a
              href="mailto:officialakisaac2018@gmail.com"
              className="inline-flex items-center justify-center rounded-lg bg-primary px-8 py-4 font-semibold text-background transition-all duration-300 hover:-translate-y-1 hover:bg-white"
            >
              Get In Touch
              <span className="ml-3 text-xl">↗</span>
            </a>
          </div>

          {/* Social Links */}
          <div className="mt-10 flex gap-6 text-sm text-muted">
            <a
              href="https://github.com/theakisaac"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-primary"
            >
              GitHub ↗
            </a>

            <a
              href="https://www.behance.net/theakisaac"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-primary"
            >
              Behance ↗
            </a>

              <a
                href="https://www.linkedin.com/in/theakisaac"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium text-muted transition-colors hover:text-primary"
              >
                LinkedIn ↗
              </a>

          </div>
        </div>

        {/* Right Column: Contact Form */}
        <div className="rounded-2xl border border-muted/20 bg-white/[0.02] p-6 md:p-8">
          <form className="space-y-6">

            {/* Name */}
            <div>
              <label
                htmlFor="name"
                className="mb-2 block text-sm font-medium text-text"
              >
                Your Name
              </label>

              <input
                type="text"
                id="name"
                name="name"
                placeholder="Enter your name"
                required
                className="w-full rounded-lg border border-muted/30 bg-white/[0.03] px-4 py-3 text-text outline-none transition-colors placeholder:text-muted/60 focus:border-primary"
              />
            </div>

            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-medium text-text"
              >
                Email Address
              </label>

              <input
                type="email"
                id="email"
                name="email"
                placeholder="Enter your email"
                required
                className="w-full rounded-lg border border-muted/30 bg-white/[0.03] px-4 py-3 text-text outline-none transition-colors placeholder:text-muted/60 focus:border-primary"
              />
            </div>

            {/* Message */}
            <div>
              <label
                htmlFor="message"
                className="mb-2 block text-sm font-medium text-text"
              >
                Your Message
              </label>

              <textarea
                id="message"
                name="message"
                rows="5"
                placeholder="Tell me about your idea..."
                required
                className="w-full resize-none rounded-lg border border-muted/30 bg-white/[0.03] px-4 py-3 text-text outline-none transition-colors placeholder:text-muted/60 focus:border-primary"
              />
            </div>

            {/* Submit Button */}
            <button
              type="button"
              className="w-full rounded-lg bg-primary px-6 py-4 font-semibold text-background transition-all duration-300 hover:-translate-y-1 hover:bg-white"
            >
              Send Message
              <span className="ml-2">↗</span>
            </button>

          </form>
        </div>

      </motion.div>
    </section>
  );
}

export default Contact;
