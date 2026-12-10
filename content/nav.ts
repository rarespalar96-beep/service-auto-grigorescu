/** Navigație principală — sursă unică pentru header și footer. */
import { asiguratori } from "@/content/asiguratori";

export interface NavItem {
  label: string;
  href: string;
  /** Submeniu (lista derulantă din header și din meniul mobil); footer-ul îl ignoră. */
  copii?: NavItem[];
}

export const navPrincipal: NavItem[] = [
  { label: "Acasă", href: "/" },
  { label: "Servicii", href: "/servicii" },
  {
    label: "Constatare daune",
    href: "/constatare-daune",
    copii: asiguratori.map((a) => ({ label: a.nume, href: `/constatare-daune/${a.slug}` })),
  },
  { label: "ITP", href: "/itp" },
  { label: "Despre", href: "/despre" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export const navLegal: NavItem[] = [
  { label: "Politica de confidențialitate", href: "/politica-de-confidentialitate" },
  { label: "Politica de cookies", href: "/politica-cookies" },
  { label: "Termeni și condiții", href: "/termeni" },
];
