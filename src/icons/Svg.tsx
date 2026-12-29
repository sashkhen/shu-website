import type { SVGProps } from "react";

export type IconProps = Omit<
  SVGProps<SVGSVGElement>,
  "children" | "height" | "viewBox" | "width" | "xmlns"
> & {
  /** Width and height. Follows the text size by default. */
  size?: number | string;
  /** The icon's main color. Follows the text color by default. */
  color?: string;
  /** Color of the inside. Most icons have none by default. */
  fill?: string;
  /** Color of the line. Most icons use `color` by default. */
  stroke?: string;
  /** Line thickness in `viewBox` units, so it scales with the icon. */
  strokeWidth?: number | string;
  /** Names the icon for screen readers, which otherwise skip it. */
  title?: string;
};

export type SvgProps = IconProps &
  Required<Pick<SVGProps<SVGSVGElement>, "children" | "viewBox">>;

/** The base of every icon. Paths inherit its `fill` and `stroke`. */
const Svg: React.FC<SvgProps> = ({
  size = "1em",
  fill = "none",
  title,
  children,
  ...props
}) => {
  return (
    // biome-ignore lint/a11y/noSvgWithoutTitle: always has a title or aria-hidden
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      fill={fill}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      {...props}
    >
      {title ? <title>{title}</title> : null}
      {children}
    </svg>
  );
};

export default Svg;
