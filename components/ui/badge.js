export function Badge({ children, variant = "default", className = "" }) {
  const baseStyle =
    "inline-flex items-center px-3 py-1 rounded-full text-sm font-medium transition";

  const variants = {
    default: "bg-gray-100 text-gray-800",
    success: "bg-green-100 text-green-700",
    primary: "bg-blue-100 text-blue-700",
    danger: "bg-red-100 text-red-700",
    dark: "bg-[#07102e] text-white",
  };

  return (
    <span className={`${baseStyle} ${variants[variant]} ${className}`}>
      {children}
    </span>
  );
}