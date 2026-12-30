import Svg, { type IconProps } from "./Svg";

const SunIcon: React.FC<IconProps> = ({
  stroke = "currentColor",
  strokeWidth = 1.5,
  ...props
}) => {
  return (
    <Svg
      viewBox="0 0 16 16"
      strokeLinecap="round"
      stroke={stroke}
      strokeWidth={strokeWidth}
      {...props}
    >
      <circle cx="8" cy="8" r="2.5" />
      <path d="M8 1v2M8 13v2M1 8h2M13 8h2M3 3l1.4 1.4M11.6 11.6 13 13M3 13l1.4-1.4M11.6 4.4 13 3" />
    </Svg>
  );
};

export default SunIcon;
