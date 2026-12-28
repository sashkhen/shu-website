import type { SvgProps } from "./types";

const MoonIcon: React.FC<SvgProps> = (props) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 16 16"
      aria-hidden="true"
      {...props}
    >
      <path
        d="M14 9.5A6 6 0 0 1 6.5 2a6 6 0 1 0 7.5 7.5z"
        fill="currentColor"
      />
    </svg>
  );
};

export default MoonIcon;
