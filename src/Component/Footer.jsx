
function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-muted/20 px-6 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 text-center md:flex-row md:text-left">

        {/* Copyright */}
        <p className="text-sm text-muted">
          © {currentYear} Isaac Akerele. All rights reserved.
        </p>

        {/* Footer Message */}
        <p className="text-sm text-muted">
          Designed and built for you.
        </p>

        {/* Back to Top */}
        <a
          href="#home"
          className="text-sm font-semibold text-primary transition-colors hover:text-white"
        >
          Back to Top ↑
        </a>

      </div>
    </footer>
  );
}

export default Footer;
