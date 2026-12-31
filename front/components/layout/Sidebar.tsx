"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Icon from "@/components/ui/Icon";
import { navLinks } from "@/lib/navigation";
import { useSidebar } from "./SidebarProvider";

export default function Sidebar() {
  const pathname = usePathname();
  const { isMinimized, toggleSidebar } = useSidebar();

  return (
    <aside
      data-minimized={isMinimized}
      className="group sticky top-0 hidden h-dvh w-sidebar shrink-0 flex-col gap-s300 overflow-y-auto rounded-r-2xl bg-grey-900 pb-s300 transition-[width] data-[minimized=true]:w-sidebar-min wide:flex"
    >
      <div className="px-s400 py-s500">
        <Image
          src="/images/logo-large.svg"
          alt="Finance"
          width={122}
          height={22}
          loading="eager"
          className="group-data-[minimized=true]:hidden"
        />
        <Image
          src="/images/logo-small.svg"
          alt="Finance"
          width={14}
          height={22}
          loading="eager"
          className="mx-auto hidden group-data-[minimized=true]:block"
        />
      </div>

      <nav aria-label="Main" className="flex-1">
        <ul className="flex flex-col gap-s50 pr-s300 group-data-[minimized=true]:pr-s100">
          {navLinks.map(({ label, href, icon }) => {
            const isActive = pathname === href;

            return (
              <li key={href}>
                <Link
                  href={href}
                  aria-label={label}
                  aria-current={isActive ? "page" : undefined}
                  className={`flex items-center gap-s200 rounded-r-card border-l-4 py-s200 pr-s200 pl-7 text-preset-3 transition-colors ${
                    isActive
                      ? "border-green bg-beige-100 text-grey-900"
                      : "border-transparent text-grey-300 hover:text-grey-100"
                  }`}
                >
                  <Icon src={icon} className={isActive ? "text-green" : ""} />
                  <span className="whitespace-nowrap group-data-[minimized=true]:hidden">
                    {label}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <button
        type="button"
        aria-label={isMinimized ? "Expand menu" : "Minimize menu"}
        onClick={toggleSidebar}
        className="flex items-center gap-s200 px-s400 py-s200 text-preset-3 text-grey-300 transition-colors hover:text-grey-100"
      >
        <Icon
          src="/images/icon-minimize-menu.svg"
          className="group-data-[minimized=true]:rotate-180"
        />
        <span className="whitespace-nowrap group-data-[minimized=true]:hidden">
          Minimize Menu
        </span>
      </button>
    </aside>
  );
}
