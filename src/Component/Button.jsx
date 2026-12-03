
function Button({
  children,
  variant = "primary",
  href,
  onClick,
  type = "button",
  disabled = false,
}) {
  const styles = {
    primary: "bg-primary text-background hover:bg-white",
    secondary:
      "border border-muted text-text hover:border-primary hover:text-primary",
  };

  const className = `inline-block rounded-lg px-6 py-3 font-semibold transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_6px_20px_rgba(56,189,248,0.2)] active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-50 ${styles[variant]}`;

  if (href) {
    return (
      <a href={href} className={className}>
        {children}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={className}
    >
      {children}
    </button>
  );
}

export default Button;
