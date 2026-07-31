import type { Accent } from "./links";

export type NavLinkProps = {
  href: string;
  label: string;
  description: string;
  icon: string;
  accent: Accent;
  isActive: boolean;
  onClick?: () => void;
};

export type MobileNavLinkProps = {
  href: string;
  label: string;
  icon: string;
  accent: Accent;
  isActive: boolean;
  onClick?: () => void;
};