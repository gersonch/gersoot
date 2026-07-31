export type Accent = "join" | "discover" | "learn" | "present" | "create";

export const links: {
  href: string;
  label: string;
  description: string;
  icon: string;
  accent: Accent;
}[] = [
  {
    href: "/descubre",
    label: "Descubre",
    description: "Explorar juegos",
    icon: "/icons/descubre.svg",
    accent: "discover",
  },
  {
    href: "/aprende",
    label: "Aprende",
    description: "Aprende a jugar",
    icon: "/icons/aprende.svg",
    accent: "learn",
  },
  {
    href: "/presentar",
    label: "Presentar",
    description: "Presenta un juego",
    icon: "/icons/presentar.svg",
    accent: "present",
  },
  {
    href: "/create",
    label: "Crea",
    description: "Crea tu juego",
    icon: "/icons/crea.svg",
    accent: "create",
  },
  {
    href: "/",
    label: "Unirse",
    description: "Únete al juego",
    icon: "/icons/unirse.svg",
    accent: "join",
  },
];
