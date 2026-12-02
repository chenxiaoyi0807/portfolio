declare function DotGrid(props: {
  className?: string;
  dotSize?: number;
  gap?: number;
  baseColor?: string;
  activeColor?: string;
  proximity?: number;
  strength?: number;
  shockStrength?: number;
  glow?: number;
  fade?: number;
  opacity?: number;
  intro?: boolean;
}): JSX.Element;

export default DotGrid;
