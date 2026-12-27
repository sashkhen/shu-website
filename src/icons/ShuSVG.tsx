import type { SvgProps } from "./types";

export type ShuSVGProps = SvgProps & {
  title?: string;
};

const ShuSVG: React.FC<ShuSVGProps> = ({
  title = "Shu",
  fill = "currentColor",
  ...props
}) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 30 30"
      fill={fill}
      role="img"
      {...props}
    >
      <title>{title}</title>
      <path d="M5 4A1 1 0 0 0 4 5L4 15A1 1 0 0 0 5 16L7 16A1 1 0 0 1 8 17L8 23A1 1 0 0 1 7 24A1 1 0 0 1 6 23L6 19A1 1 0 0 0 5 18A1 1 0 0 0 4 19L4 25A1 1 0 0 0 5 26L9 26A1 1 0 0 0 10 25L10 15A1 1 0 0 0 9 14L7 14A1 1 0 0 1 6 13L6 7A1 1 0 0 1 7 6A1 1 0 0 1 8 7L8 11A1 1 0 0 0 9 12A1 1 0 0 0 10 11L10 5A1 1 0 0 0 9 4Z" />
      <path d="M13 26A1 1 0 0 1 12 25L12 5A1 1 0 0 1 13 4A1 1 0 0 1 14 5L14 13A1 1 0 0 0 15 14A1 1 0 0 0 16 13L16 5A1 1 0 0 1 17 4A1 1 0 0 1 18 5L18 25A1 1 0 0 1 17 26A1 1 0 0 1 16 25L16 17A1 1 0 0 0 15 16A1 1 0 0 0 14 17L14 25A1 1 0 0 1 13 26Z" />
      <path d="M21 4A1 1 0 0 0 20 5L20 25A1 1 0 0 0 21 26L25 26A1 1 0 0 0 26 25L26 5A1 1 0 0 0 25 4A1 1 0 0 0 24 5L24 23A1 1 0 0 1 23 24A1 1 0 0 1 22 23L22 5A1 1 0 0 0 21 4Z" />
    </svg>
  );
};

export default ShuSVG;
