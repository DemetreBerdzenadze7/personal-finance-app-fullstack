interface IconProps {
  src: string;
  className?: string;
}

export default function Icon({ src, className = "" }: IconProps) {
  return (
    <span
      aria-hidden="true"
      className={`size-s300 shrink-0 bg-current mask-center mask-no-repeat ${className}`}
      style={{ maskImage: `url(${src})` }}
    />
  );
}
