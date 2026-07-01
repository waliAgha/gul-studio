function Button({
  children,
  type = "button",
  onClick,
  variant = "primary",
  disabled = false,
}) {
  const styles = {
    primary: "bg-black text-white hover:bg-stone-800",

    secondary: "border border-stone-300 hover:bg-stone-100",

    danger: "bg-red-600 text-white hover:bg-red-700",

    success: "bg-emerald-600 text-white hover:bg-emerald-700",
  };

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={`
        px-6
        py-3
        rounded-lg
        transition
        duration-200
        font-medium
        disabled:opacity-50
        disabled:cursor-not-allowed
        ${styles[variant]}
      `}
    >
      {children}
    </button>
  );
}

export default Button;
