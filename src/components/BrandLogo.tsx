interface BrandLogoProps {
  size?: "sm" | "md";
}

export default function BrandLogo({ size = "md" }: BrandLogoProps) {
  const boxClass = size === "sm" ? "h-8 w-8" : "h-9 w-9";
  const svgClass = size === "sm" ? "h-4 w-4" : "h-5 w-5";

  return (
    <span
      className={`flex ${boxClass} items-center justify-center rounded-full bg-gradient-to-br from-indigo-600 via-violet-600 to-sky-500 text-white shadow-md shadow-indigo-600/25`}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={svgClass}
        aria-hidden="true"
      >
        <path
          d="M12 3L4.5 7.5V16.5L12 21L19.5 16.5V7.5L12 3Z"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinejoin="round"
        />
        <path
          d="M8.5 10.5L12 14.5L15.5 10.5"
          stroke="currentColor"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}
