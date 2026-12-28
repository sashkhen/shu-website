import type { SvgProps } from "./types";

export type Shape = "circle" | "square" | "triangle" | "cross";

export type ShapeIconProps = SvgProps & {
  shape: Shape;
};

const PATHS: Record<Shape, string> = {
  circle: "M7 0a7 7 0 1 0 0 14A7 7 0 1 0 7 0Z",
  square: "M0 0h14v14H0Z",
  triangle: "M7 0 14 14H0Z",
  cross: "M5 0h4v5h5v4H9v5H5V9H0V5h5Z",
};

const ShapeIcon: React.FC<ShapeIconProps> = ({ shape, ...props }) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 14 14"
      width="1em"
      height="1em"
      fill="currentColor"
      aria-hidden="true"
      {...props}
    >
      <path d={PATHS[shape]} />
    </svg>
  );
};

export default ShapeIcon;
