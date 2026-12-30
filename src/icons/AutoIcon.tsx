import Svg, { type IconProps } from "./Svg";

const AutoIcon: React.FC<IconProps> = ({
  fill = "currentColor",
  stroke = "currentColor",
  strokeWidth = 1.5,
  ...props
}) => {
  return (
    <Svg
      viewBox="0 0 16 16"
      fill={fill}
      stroke={stroke}
      strokeWidth={strokeWidth}
      {...props}
    >
      <path d="M8 2a6 6 0 0 0 0 12z" stroke="none" />
      <circle cx="8" cy="8" r="6" fill="none" />
    </Svg>
  );
};

export default AutoIcon;
