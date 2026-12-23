"use client";

import type { ReactNode } from "react";

export default function MenuTrigger({
  className,
  children,
}: {
  className: string;
  children: ReactNode;
}) {
  function openMenu(event: React.MouseEvent<HTMLButtonElement>) {
    const menu = document.getElementById("menu-overlay");
    if (!(menu instanceof HTMLElement)) {
      throw new Error("The navigation menu dialog is missing from the page.");
    }

    menu.hidden = false;
    event.currentTarget.setAttribute("aria-expanded", "true");
    menu.querySelector<HTMLElement>(".icon-button")?.focus();
  }

  return (
    <button
      type="button"
      className={className}
      aria-haspopup="dialog"
      aria-controls="menu-overlay"
      aria-expanded="false"
      data-action="open-menu"
      onClick={openMenu}
    >
      {children}
    </button>
  );
}

export function MenuCloseButton({ children }: { children: ReactNode }) {
  function closeMenu() {
    const menu = document.getElementById("menu-overlay");
    if (!(menu instanceof HTMLElement)) {
      throw new Error("The navigation menu dialog is missing from the page.");
    }

    menu.hidden = true;
    document
      .querySelectorAll<HTMLButtonElement>('[aria-controls="menu-overlay"]')
      .forEach((opener) => opener.setAttribute("aria-expanded", "false"));
    document
      .querySelector<HTMLButtonElement>('[aria-controls="menu-overlay"]')
      ?.focus({ preventScroll: true });
  }

  return (
    <button
      type="button"
      className="icon-button"
      aria-label="Close menu"
      data-action="close-menu"
      onClick={closeMenu}
    >
      {children}
    </button>
  );
}
