"use client";

import Link from "next/link";
import type { NavItem } from "@/content/nav";

/**
 * Element de meniu cu listă derulantă (ex. „Constatare daune" → asigurătorii). Se
 * deschide la hover și la focus (Tab), fără JavaScript; linkul principal duce tot
 * la pagina-părinte. `pt-4` ține lista legată de link, ca hover-ul să nu se piardă.
 *
 * La clic pe un link sau la Escape scoatem focusul din meniu: header-ul rămâne montat
 * la navigare, iar focusul rămas pe linkul apăsat ar ține lista deschisă
 * (`group-focus-within`) și pe pagina nouă.
 */
export default function MeniuDerulant({ item, copii }: { item: NavItem; copii: NavItem[] }) {
  const inchide = () => {
    const activ = document.activeElement;
    if (activ instanceof HTMLElement) activ.blur();
  };
  return (
    <div
      className="group relative"
      onClick={inchide}
      onKeyDown={(e) => {
        if (e.key === "Escape") inchide();
      }}
    >
      <Link
        href={item.href}
        aria-haspopup="true"
        className="flex items-center gap-1 text-lg font-bold text-ink-invert transition-colors hover:text-accent-light group-hover:text-accent-light"
      >
        {item.label}
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden
          className="transition-transform group-hover:rotate-180 group-focus-within:rotate-180"
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </Link>
      <div className="invisible absolute left-1/2 top-full z-50 -translate-x-1/2 pt-4 opacity-0 transition-opacity duration-150 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
        <div className="w-[34rem] rounded-xl border border-antracit-600 bg-antracit p-3 shadow-2xl">
          <p className="px-3 pb-2 pt-1 font-display text-sm font-semibold uppercase tracking-widest text-muted-invert">
            Daune la asigurători
          </p>
          <ul className="grid grid-cols-2 gap-0.5">
            {copii.map((c) => (
              <li key={c.href}>
                <Link
                  href={c.href}
                  className="block rounded-md px-3 py-2 text-base font-semibold text-ink-invert transition-colors hover:bg-antracit-700 hover:text-accent-light focus-visible:bg-antracit-700"
                >
                  {c.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href={item.href}
            className="mt-2 block border-t border-antracit-600 px-3 pb-1 pt-3 text-sm font-semibold text-accent-light hover:underline"
          >
            Cum decurge o constatare de daună →
          </Link>
        </div>
      </div>
    </div>
  );
}
