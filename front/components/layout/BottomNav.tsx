"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Icon from "@/components/ui/Icon";
import { navLinks } from "@/lib/navigation";

export default function BottomNav() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Main"
      className="fixed inset-x-0 bottom-0 z-10 rounded-t-control bg-grey-900 px-s200 pt-s100 tablet:px-s500 wide:hidden"
    >
      <ul className="flex justify-between">
        {navLinks.map(({ label, href, icon }) => {
          const isActive = pathname === href;

          return (
            <li key={href} className="flex-1 tablet:max-w-26">
              <Link
                href={href}
                aria-label={label}
                aria-current={isActive ? "page" : undefined}
                className={`flex flex-col items-center gap-s50 rounded-t-control border-b-4 pt-s100 pb-s100 text-preset-5-bold transition-colors ${
                  isActive
                    ? "border-green bg-beige-100 text-grey-900"
                    : "border-transparent text-grey-300 hover:text-grey-100"
                }`}
              >
                <Icon src={icon} className={isActive ? "text-green" : ""} />
                <span className="hidden whitespace-nowrap tablet:block">
                  {label}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
