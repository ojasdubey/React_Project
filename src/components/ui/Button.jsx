export function Button({
  children,
  variant = "primary",
  type = "button",
  disabled,
  className = "",
  onClick,
  ...rest
}) {
  const variantClass = `btn btn--${variant}`;
  return (
    <button
      type={type}
      className={`${variantClass} ${className}`.trim()}
      disabled={disabled}
      onClick={onClick}
      {...rest}
    >
      {children}
    </button>
  );
}
