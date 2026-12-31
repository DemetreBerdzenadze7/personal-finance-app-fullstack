import Link from "next/link";
import Icon from "./Icon";

interface CardHeaderProps {
  title: string;
  linkText: string;
  href: string;
}

export default function CardHeader({ title, linkText, href }: CardHeaderProps) {
  return (
    <div className="flex items-center justify-between gap-s300">
      <h2 className="text-preset-2">{title}</h2>
      <Link
        href={href}
        className="flex items-center gap-s150 text-grey-500 transition-colors hover:text-grey-900"
      >
        {linkText}
        <Icon src="/images/icon-caret-right.svg" className="size-s150" />
      </Link>
    </div>
  );
}
