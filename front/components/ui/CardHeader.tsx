import Link from "next/link";
import Icon from "./Icon";

interface CardHeaderProps {
  title: string;
  linkText: string;
  href: string;
  small?: boolean;
}

export default function CardHeader({
  title,
  linkText,
  href,
  small = false,
}: CardHeaderProps) {
  return (
    <div className="flex items-center justify-between gap-s200">
      {small ? (
        <h3 className="text-preset-3">{title}</h3>
      ) : (
        <h2 className="text-preset-2">{title}</h2>
      )}
      <Link
        href={href}
        className="flex shrink-0 items-center gap-s150 text-grey-500 transition-colors hover:text-grey-900"
      >
        {linkText}
        <Icon src="/images/icon-caret-right.svg" size="size-s150" />
      </Link>
    </div>
  );
}
