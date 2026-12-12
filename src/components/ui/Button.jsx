const sizeClassNames = {
  md: "rounded-xl px-8 py-3 font-bold",
  sm: "rounded-lg px-4 py-2 font-semibold",
};

const buttonClassName =
  "group relative z-30 inline-flex cursor-pointer items-center justify-center overflow-hidden bg-brand-800 text-white shadow-sm ring-1 ring-brand-800 ring-offset-2 ring-offset-brand-100 transition-all duration-300 ease hover:-translate-y-0.5 hover:bg-brand-900 hover:ring-offset-brand-900 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 active:translate-y-0";

export default function Button({
  children,
  className = "",
  href,
  size = "md",
  type = "button",
  ...props
}) {
  const Component = href ? "a" : "button";
  const contentSizeClassName = size === "sm" ? "text-xs" : "text-sm";

  return (
    <Component
      {...props}
      href={href}
      type={href ? undefined : type}
      className={`${buttonClassName} ${sizeClassNames[size]} ${className}`}
    >
      <span
        aria-hidden="true"
        className="absolute right-0 bottom-0 -mr-5 -mb-8 h-20 w-8 translate-x-1 rotate-45 bg-white opacity-10 transition-all duration-300 ease-out group-hover:translate-x-0"
      />
      <span
        aria-hidden="true"
        className="absolute top-0 left-0 -mt-1 -ml-12 h-8 w-20 -translate-x-1 -rotate-45 bg-white opacity-10 transition-all duration-300 ease-out group-hover:translate-x-0"
      />
      <span
        className={`relative z-20 flex items-center gap-2 leading-none ${contentSizeClassName}`}
      >
        {children}
      </span>
    </Component>
  );
}
