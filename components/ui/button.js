export function Button({
  children,
  variant = "default",
  size = "md",
  className = "",
  ...props
}) {
  const baseStyle =
    "inline-flex items-center justify-center rounded-lg font-medium transition-all duration-300 focus:outline-none";

  const variants = {
    default: "bg-[#07102e] text-white hover:bg-[#0a1640]",
    outline:
      "border-2 border-gray-300 text-gray-700 hover:border-[#07102e] hover:text-[#07102e]",
    ghost: "bg-transparent hover:bg-gray-100",
  };

  const sizes = {
    sm: "px-3 py-1 text-sm",
    md: "px-5 py-2 text-base",
    lg: "px-7 py-3 text-lg",
  };

  return (
    <button
      className={`${baseStyle} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}