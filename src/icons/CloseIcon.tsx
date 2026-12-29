import Svg, { type IconProps } from "./Svg";

/** No `fill`: a cross of two lines has no inside. */
export type CloseIconProps = Omit<IconProps, "fill">;

const CloseIcon: React.FC<CloseIconProps> = ({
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
      <path d="M3 3l10 10M13 3 3 13" />
    </Svg>
  );
};

export default CloseIcon;
