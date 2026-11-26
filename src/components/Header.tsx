import Link from "next/link";
import NavLink from "@/components/NavLink";
import Image from "next/image";

export default function Header() {
  return (
    <header className="border-b-2 border-gold bg-cream text-ink">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4">
        <Link
          href="/"
          className="flex items-center gap-2 font-serif text-2xl font-semibold text-brand"
        >
          <Image
            src="/images/logo.png"
            alt=""
            width={64}
            height={64}
            className="h-8 w-8 rounded-full object-cover ring-1 ring-gold"
          />
          SpeaLtd
        </Link>
        <ul className="flex gap-4 text-sm md:gap-6">
          <li>
            <NavLink href="/gallery">Gallery</NavLink>
          </li>
          <li>
            <NavLink href="/curtains">Curtains</NavLink>
          </li>
          <li>
            <NavLink href="/contact">Contact</NavLink>
          </li>
        </ul>
      </nav>
    </header>
  );
}
