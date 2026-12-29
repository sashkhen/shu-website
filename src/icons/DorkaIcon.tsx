import Svg, { type IconProps } from "./Svg";

/** Dorka the cat, 7×6 pixels. Her eyes and nose are see-through. */
const DorkaIcon: React.FC<IconProps> = ({
  fill = "currentColor",
  ...props
}) => {
  return (
    <Svg viewBox="0 -0.5 7 7" fill={fill} {...props}>
      <path d="M0 0H1V1H2V2H5V1H6V0H7V5H6V6H1V5H0ZM1 3V4H2V3ZM5 3V4H6V3ZM3 4V5H4V4Z" />
    </Svg>
  );
};

export default DorkaIcon;
