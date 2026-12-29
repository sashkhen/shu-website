import Svg, { type IconProps } from "./Svg";

const MoonIcon: React.FC<IconProps> = ({
  stroke = "currentColor",
  strokeWidth = 1.5,
  ...props
}) => {
  return (
    <Svg
      viewBox="0 0 16 16"
      strokeLinejoin="round"
      stroke={stroke}
      strokeWidth={strokeWidth}
      {...props}
    >
      <path d="M14 9.5A6 6 0 0 1 6.5 2a6 6 0 1 0 7.5 7.5z" />
    </Svg>
  );
};

export default MoonIcon;
