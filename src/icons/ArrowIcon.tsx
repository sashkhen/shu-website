import Svg, { type IconProps } from "./Svg";

export type ArrowDirection = "right" | "up-right" | "up";

/** No `fill`: an arrow has no inside. */
export type ArrowIconProps = Omit<IconProps, "fill"> & {
  direction?: ArrowDirection;
};

const ROTATION: Record<ArrowDirection, string | undefined> = {
  right: undefined,
  "up-right": "rotate(-45 8 8)",
  up: "rotate(-90 8 8)",
};

const ArrowIcon: React.FC<ArrowIconProps> = ({
  direction = "right",
  stroke = "currentColor",
  strokeWidth = 1.5,
  ...props
}) => {
  return (
    <Svg
      viewBox="0 0 16 16"
      stroke={stroke}
      strokeWidth={strokeWidth}
      {...props}
    >
      {/* the path turns, not the whole icon, so the icon's box stays square */}
      <path
        d="M1 8h13M8 2l6 6-6 6"
        transform={ROTATION[direction]}
        fill="none"
      />
    </Svg>
  );
};

export default ArrowIcon;
