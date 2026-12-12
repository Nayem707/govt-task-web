const buttonClassName =
  "group relative z-30 inline-flex cursor-pointer items-center justify-center overflow-hidden rounded-md bg-brand-800 px-8 py-3 font-bold text-white ring-1 ring-brand-800 ring-offset-2 ring-offset-brand-200 transition-all duration-300 ease hover:bg-brand-900 hover:ring-offset-brand-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600";

export default function Button({
  children,
  className = "",
  href,
  type = "button",
  ...props
}) {
  const Component = href ? "a" : "button";

  return (
    <Component
      {...props}
      href={href}
      type={href ? undefined : type}
      className={`${buttonClassName} ${className}`}
    >
      <span
        aria-hidden="true"
        className="absolute right-0 bottom-0 -mr-5 -mb-8 h-20 w-8 translate-x-1 rotate-45 bg-white opacity-10 transition-all duration-300 ease-out group-hover:translate-x-0"
      />
      <span
        aria-hidden="true"
        className="absolute top-0 left-0 -mt-1 -ml-12 h-8 w-20 -translate-x-1 -rotate-45 bg-white opacity-10 transition-all duration-300 ease-out group-hover:translate-x-0"
      />
      <span className="relative z-20 flex items-center gap-2 text-sm leading-none">
        {children}
      </span>
    </Component>
  );
}
