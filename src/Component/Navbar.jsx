
import { useState } from "react";

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Shared animation classes for mobile navigation links
  const mobileLink =
  "transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]";

  return (
    <nav className="border-b border-muted/20">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">

        {/* Logo */}
        <a href="#home" onClick={() => setIsMenuOpen(false)}>
          <img
            src="/isaac logo.png"
            alt="Isaac Akerele"
            className="h-14 w-auto"
          />
        </a>

        {/* Desktop Navigation */}
        <ul className="hidden items-center gap-8 text-sm text-muted md:flex">
          <li><a href="#home" className="transition-colors hover:text-primary">Home</a></li>
          <li><a href="#about" className="transition-colors hover:text-primary">About</a></li>
          <li><a href="#skills" className="transition-colors hover:text-primary">Skills</a></li>
          <li><a href="#projects" className="transition-colors hover:text-primary">Projects</a></li>
        </ul>

        {/* Desktop Contact Button */}
        <a
          href="#contact"
          className="hidden rounded-lg bg-primary px-5 py-2.5 font-semibold text-background transition-colors hover:bg-white md:block"
        >
          Let's Talk
        </a>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="text-2xl text-text md:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
        >
          {isMenuOpen ? "✕" : "☰"}
        </button>

      </div>

      {/* Mobile Navigation */}
      <div
        id="mobile-navigation"
        className={`overflow-hidden transition-all duration-800 ease-[cubic-bezier(0.22,1,0.36,1)] md:hidden ${
          isMenuOpen
            ? "max-h-96 opacity-100"
            : "max-h-0 opacity-0"
        }`}
      >
        <ul className="flex flex-col items-end gap-5 border-t border-muted/20 px-6 py-5 text-sm text-muted">

          <li className={`${mobileLink} delay-100 ${
            isMenuOpen
              ? "translate-y-0 opacity-100"
              : "translate-y-3 opacity-0"
          }`}>
            <a href="#home" onClick={() => setIsMenuOpen(false)}>Home</a>
          </li>

          <li className={`${mobileLink} delay-200 ${
            isMenuOpen
              ? "translate-y-0 opacity-100"
              : "translate-y-3 opacity-0"
          }`}>
            <a href="#about" onClick={() => setIsMenuOpen(false)}>About</a>
          </li>

          <li className={`${mobileLink} delay-300 ${
            isMenuOpen
              ? "translate-y-0 opacity-100"
              : "translate-y-3 opacity-0"
          }`}>
            <a href="#skills" onClick={() => setIsMenuOpen(false)}>Skills</a>
          </li>

          <li className={`${mobileLink} delay-[400ms] ${
            isMenuOpen
              ? "translate-y-0 opacity-100"
              : "translate-y-3 opacity-0"
          }`}>
            <a href="#projects" onClick={() => setIsMenuOpen(false)}>Projects</a>
          </li>

          <li className={`${mobileLink} delay-500 ${
            isMenuOpen
              ? "translate-y-0 opacity-100"
              : "translate-y-3 opacity-0"
          }`}>
            <a
              href="#contact"
              onClick={() => setIsMenuOpen(false)}
              className="rounded-lg bg-primary px-4 py-1.5 text-sm font-semibold text-background transition-colors hover:bg-white"
            >
              Let's Talk
            </a>
          </li>

        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
