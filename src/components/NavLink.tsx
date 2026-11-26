"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function NavLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isActive = pathname === href;

  return (
    <Link
      href={href}
      className={
        isActive
          ? "border-b-2 border-gold pb-1"
          : "border-b-2 border-transparent pb-1"
      }
    >
      {children}
    </Link>
  );
}
