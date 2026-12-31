interface IconProps {
  src: string;
  size?: string;
  className?: string;
}

export default function Icon({
  src,
  size = "size-s300",
  className = "",
}: IconProps) {
  return (
    <span
      aria-hidden="true"
      className={`${size} shrink-0 bg-current mask-center mask-no-repeat ${className}`}
      style={{ maskImage: `url(${src})` }}
    />
  );
}
