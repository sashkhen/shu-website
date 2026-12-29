import Svg, { type IconProps } from "./Svg";

/**
 * The logo. Its paths are the same as in `src/app/icon.svg` and touch the edges
 * of the box, so an outline needs `overflow` to show in full.
 */
const ShuIcon: React.FC<IconProps> = ({ fill = "currentColor", ...props }) => {
  return (
    <Svg viewBox="0 0 22 22" overflow="visible" fill={fill} {...props}>
      <path d="M1 0A1 1 0 0 0 0 1L0 11A1 1 0 0 0 1 12L3 12A1 1 0 0 1 4 13L4 19A1 1 0 0 1 3 20A1 1 0 0 1 2 19L2 15A1 1 0 0 0 1 14A1 1 0 0 0 0 15L0 21A1 1 0 0 0 1 22L5 22A1 1 0 0 0 6 21L6 11A1 1 0 0 0 5 10L3 10A1 1 0 0 1 2 9L2 3A1 1 0 0 1 3 2A1 1 0 0 1 4 3L4 7A1 1 0 0 0 5 8A1 1 0 0 0 6 7L6 1A1 1 0 0 0 5 0Z" />
      <path d="M9 22A1 1 0 0 1 8 21L8 1A1 1 0 0 1 9 0A1 1 0 0 1 10 1L10 9A1 1 0 0 0 11 10A1 1 0 0 0 12 9L12 1A1 1 0 0 1 13 0A1 1 0 0 1 14 1L14 21A1 1 0 0 1 13 22A1 1 0 0 1 12 21L12 13A1 1 0 0 0 11 12A1 1 0 0 0 10 13L10 21A1 1 0 0 1 9 22Z" />
      <path d="M17 0A1 1 0 0 0 16 1L16 21A1 1 0 0 0 17 22L21 22A1 1 0 0 0 22 21L22 1A1 1 0 0 0 21 0A1 1 0 0 0 20 1L20 19A1 1 0 0 1 19 20A1 1 0 0 1 18 19L18 1A1 1 0 0 0 17 0Z" />
    </Svg>
  );
};

export default ShuIcon;
