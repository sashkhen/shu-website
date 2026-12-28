import type { SvgProps } from "./types";

export type ArrowDirection = "right" | "up-right" | "up";

export type ArrowIconProps = SvgProps & {
  direction?: ArrowDirection;
};

const ROTATION: Record<ArrowDirection, string | undefined> = {
  right: undefined,
  "up-right": "rotate(-45 8 8)",
  up: "rotate(-90 8 8)",
};

const ArrowIcon: React.FC<ArrowIconProps> = ({
  direction = "right",
  ...props
}) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 16 16"
      width="1em"
      height="1em"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      aria-hidden="true"
      {...props}
    >
      {/* the path turns, not the svg, so the icon's box stays square */}
      <path
        d="M1 8h13M8 2l6 6-6 6"
        transform={ROTATION[direction]}
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
};

export default ArrowIcon;
