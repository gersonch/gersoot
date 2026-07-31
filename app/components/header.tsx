"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { links } from "./header/links";
import type { NavLinkProps, MobileNavLinkProps } from "./header/types";

gsap.registerPlugin(useGSAP);

function NavLink({
  href,
  label,
  description,
  icon,
  accent,
  isActive,
  onClick,
}: NavLinkProps) {
  return (
    <Link
      href={href}
      onClick={onClick}
      style={{ "--pill": `var(--${accent})` } as React.CSSProperties}
      className={`pill ${isActive ? "pill-active" : ""} flex flex-col items-start justify-center gap-0.5 rounded-md border px-4 py-2 text-sm font-medium min-w-32 max-w-32`}
    >
      <span className="flex items-center gap-2">
        <Image
          src={icon}
          alt=""
          aria-hidden="true"
          width={20}
          height={20}
          className="invert"
          style={{ width: 20, height: 20 }}
        />
        {label}
      </span>
      <span className="text-[10px] leading-tight opacity-90">
        {description}
      </span>
    </Link>
  );
}

function MobileNavLink({
  href,
  label,
  icon,
  accent,
  isActive,
  onClick,
}: MobileNavLinkProps) {
  return (
    <Link
      href={href}
      onClick={onClick}
      style={{ "--pill": `var(--${accent})` } as React.CSSProperties}
      className={`pill flex flex-col items-center justify-center gap-1 min-w-20 rounded-xl border px-3 py-2 text-xs font-semibold ${isActive ? "pill-mobile-active" : ""}`}
    >
      <Image
        src={icon}
        alt=""
        aria-hidden="true"
        width={24}
        height={24}
        className="invert"
        style={{ width: 24, height: 24 }}
      />
      <span className="text-[10px] leading-none">{label}</span>
    </Link>
  );
}

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const isFirst = useRef(true);

  useGSAP(
    () => {
      const menu = menuRef.current;
      if (!menu) return;

      if (isFirst.current) {
        isFirst.current = false;
        return;
      }

      if (open) {
        gsap.to(menu, {
          scaleY: 1,
          opacity: 1,
          duration: 0.3,
          ease: "power2.out",
        });
        gsap.fromTo(
          menu.querySelectorAll("li"),
          { opacity: 0, x: -20 },
          {
            opacity: 1,
            x: 0,
            duration: 0.5,
            stagger: 0.05,
            delay: 0.05,
            ease: "power2.out",
          },
        );
      } else {
        gsap.to(menu.querySelectorAll("li"), {
          opacity: 0,
          x: -20,
          duration: 0.3,
          stagger: 0.02,
          ease: "power2.in",
        });
        gsap.to(menu, {
          scaleY: 0,
          opacity: 0,
          duration: 0.5,
          ease: "power2.in",
        });
      }
    },
    { dependencies: [open] },
  );

  return (
    <header>
      <nav className="flex items-center justify-between md:justify-start gap-3 px-4 py-4">
        <Link href="/" className="shrink-0">
          <Image
            src="/logo.svg"
            alt="Gersoot"
            width={140}
            height={35}
          />
        </Link>

        {/* Desktop nav */}
        <ul className="hidden md:flex items-center gap-2">
          {links.map(({ href, label, description, icon, accent }) => (
            <li key={href} className="shrink-0">
              <NavLink
                href={href}
                label={label}
                description={description}
                icon={icon}
                accent={accent}
                isActive={pathname === href}
              />
            </li>
          ))}
        </ul>

        {/* Mobile burger */}
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          className="md:hidden inline-flex shrink-0 items-center justify-center rounded-lg p-2 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={open}
        >
          <Image
            src={open ? "/icons/close.svg" : "/icons/menu.svg"}
            alt=""
            aria-hidden="true"
            width={24}
            height={24}
            className="dark:invert"
            style={{ width: 24, height: 24 }}
          />
        </button>
      </nav>

      {/* Mobile menu - horizontal pills */}
      <div
        ref={menuRef}
        data-mobile-menu
        className="md:hidden absolute left-0 right-0 top-full bg-surface border-t border-zinc-200 dark:border-zinc-800 overflow-hidden origin-top opacity-0 scale-y-0"
      >
        <ul className="flex items-center justify-center gap-2 px-4 py-3 overflow-x-auto">
          {links.map(({ href, label, icon, accent }) => (
            <li key={href}>
              <MobileNavLink
                href={href}
                label={label}
                icon={icon}
                accent={accent}
                isActive={pathname === href}
                onClick={() => setOpen(false)}
              />
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
