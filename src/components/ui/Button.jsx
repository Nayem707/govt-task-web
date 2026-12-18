import { Link } from "react-router";

const sizeClassNames = {
  md: "rounded-xl px-8 py-3 font-bold",
  sm: "rounded-lg px-4 py-2 font-semibold",
  compact: "rounded-xl px-6 py-2.5 font-semibold",
};

const variantClassNames = {
  primary:
    "bg-brand-800 text-white ring-brand-800 ring-offset-brand-100 duration-300 hover:bg-brand-900 hover:ring-offset-brand-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600",
  outline:
    "border border-brand-100 bg-white text-ink-700 ring-brand-900 ring-offset-brand-50 duration-200 hover:border-brand-400 hover:bg-brand-50 hover:text-brand-800 focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 focus-visible:outline-none",
};

const buttonClassName =
  "group relative isolate inline-flex cursor-pointer items-center justify-center overflow-hidden shadow-sm ring-1 ring-offset-2 transition-all ease hover:-translate-y-0.5 hover:shadow-md active:translate-y-0";

export default function Button({
  children,
  className = "",
  href,
  to,
  variant = "primary",
  size = "md",
  type = "button",
  ...props
}) {
  const Component = href ? "a" : to ? Link : "button";
  const destinationProps = href ? { href } : to ? { to } : { type };
  const contentSizeClassName = size === "sm" ? "text-xs" : "text-sm";

  return (
    <Component
      {...props}
      {...destinationProps}
      className={`${buttonClassName} ${variantClassNames[variant]} ${sizeClassNames[size]} ${className}`}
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
