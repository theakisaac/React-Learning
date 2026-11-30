function Navbar() {


    return (

        <nav className="border-b border-muted/20">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">

        {/* Logo */}
        <a href="#home" className="font-sans text-xl font-bold">
          theakisaac<span className="text-primary">.</span>
        </a>

        {/* Navigation links */}
        <ul className="flex items-center gap-8 text-sm text-muted">
          <li><a href="#home" className="hover:text-primary transition-colors">Home</a></li>
          <li><a href="#about" className="hover:text-primary transition-colors">About</a></li>
          <li><a href="#skills" className="hover:text-primary transition-colors">Skills</a></li>
          <li><a href="#projects" className="hover:text-primary transition-colors">Projects</a></li>
        </ul>

        {/* Contact link */}
        <a
          href="#contact"
          className="rounded-lg bg-primary px-4 py-1.5 font-semibold text-background transition-colors hover:bg-white"
        >
          Let's Talk
        </a>

      </div>
    </nav>
    )
}

export default Navbar