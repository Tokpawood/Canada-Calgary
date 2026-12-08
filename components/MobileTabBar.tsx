"use client";

import Link from "next/link";
import { useEffect, useState, type ReactNode } from "react";
import { IconMore, IconX } from "./icons";

export interface TabBarItem {
  href: string;
  label: string;
  icon: (p: { size?: number }) => ReactNode;
  badge: { text: string; alert: boolean; signal?: boolean; title: string } | null;
}

/** Sections toujours visibles dans la barre ; les autres passent dans « Plus ». */
const PRIMARY = ["/parcours", "/formation", "/documents", "/budget"];

/**
 * Barre d'onglets du téléphone, en bas de l'écran (à portée du pouce), au-dessus de la barre d'accueil de l'iPhone.
 * Elle se cache pendant la saisie, quand le clavier est ouvert.
 */
export function MobileTabBar({ nav, pathname, extra }: { nav: TabBarItem[]; pathname: string; extra?: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [typing, setTyping] = useState(false);
  const primary = nav.length <= 5 ? nav : nav.filter((n) => PRIMARY.includes(n.href));
  const more = nav.length <= 5 ? [] : nav.filter((n) => !PRIMARY.includes(n.href));
  const moreActive = more.some((n) => pathname.startsWith(n.href));
  const moreAlert = more.some((n) => n.badge?.alert);

  // Clavier ouvert : la barre laisse la place au champ en cours de saisie.
  useEffect(() => {
    const isField = (el: EventTarget | null) =>
      el instanceof HTMLElement && (el.matches("textarea, select, [contenteditable=true]") || (el instanceof HTMLInputElement && !["checkbox", "radio", "button", "submit", "range", "file"].includes(el.type)));
    const onIn = (e: FocusEvent) => setTyping(isField(e.target));
    const onOut = () => setTyping(false);
    document.addEventListener("focusin", onIn);
    document.addEventListener("focusout", onOut);
    return () => {
      document.removeEventListener("focusin", onIn);
      document.removeEventListener("focusout", onOut);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const tab = (n: TabBarItem, onClick?: () => void) => {
    const active = pathname.startsWith(n.href);
    const Icon = n.icon;
    return (
      <Link
        key={n.href}
        href={n.href}
        onClick={onClick}
        aria-current={active ? "page" : undefined}
        className={`tabbar-item relative flex min-w-0 flex-1 flex-col items-center justify-center gap-0.5 pt-1.5 pb-1 text-[10.5px] font-semibold ${active ? "text-signal" : "text-night-muted"}`}
      >
        <span className={`grid h-7 w-12 place-items-center rounded-full transition-colors ${active ? "bg-signal/15" : ""}`}>
          <Icon size={20} />
        </span>
        <span className="max-w-full truncate">{n.label}</span>
        {n.badge && (n.badge.alert || n.badge.signal) && (
          <span
            className={`mono absolute top-0.5 left-1/2 ml-2 min-w-[16px] rounded-full px-1 text-center text-[9.5px] leading-[16px] ${n.badge.alert ? "bg-bad text-white" : "bg-signal text-black"}`}
            title={n.badge.title}
          >
            {n.badge.text}
            <span className="sr-only"> : {n.badge.title}</span>
          </span>
        )}
      </Link>
    );
  };

  return (
    <>
      <nav aria-label="Sections" className={`tabbar no-print fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-night/95 text-night-ink backdrop-blur-md lg:hidden ${typing ? "tabbar-hidden" : ""}`}>
        <div className="mx-auto flex max-w-[560px] items-stretch">
          {primary.map((n) => tab(n))}
          {more.length > 0 && (
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-haspopup="dialog"
              aria-expanded={open}
              className={`tabbar-item relative flex min-w-0 flex-1 flex-col items-center justify-center gap-0.5 pt-1.5 pb-1 text-[10.5px] font-semibold ${moreActive ? "text-signal" : "text-night-muted"}`}
            >
              <span className={`grid h-7 w-12 place-items-center rounded-full ${moreActive ? "bg-signal/15" : ""}`}>
                <IconMore size={20} />
              </span>
              Plus
              {moreAlert && <span className="absolute top-1 left-1/2 ml-3 h-2 w-2 rounded-full bg-bad" aria-label="Alerte dans les autres sections" />}
            </button>
          )}
        </div>
      </nav>

      {open && (
        <div className="anim-fade fixed inset-0 z-50 bg-black/55 lg:hidden" onClick={() => setOpen(false)}>
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Autres sections"
            className="sheet-up absolute inset-x-0 bottom-0 rounded-t-[22px] bg-night px-4 pt-3 text-night-ink shadow-2xl"
            style={{ paddingBottom: "calc(1rem + env(safe-area-inset-bottom, 0px))" }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mx-auto mb-2 h-1 w-10 rounded-full bg-white/20" aria-hidden />
            <div className="flex items-center justify-between">
              <p className="text-[12px] font-semibold tracking-[0.14em] text-night-muted uppercase">Autres sections</p>
              <button type="button" onClick={() => setOpen(false)} aria-label="Fermer" className="grid h-10 w-10 place-items-center rounded-lg text-night-muted">
                <IconX size={18} />
              </button>
            </div>
            <div className="mt-1 grid grid-cols-2 gap-2">
              {more.map((n) => {
                const active = pathname.startsWith(n.href);
                const Icon = n.icon;
                return (
                  <Link
                    key={n.href}
                    href={n.href}
                    onClick={() => setOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className={`flex min-h-12 items-center gap-3 rounded-xl px-3 text-[14.5px] font-semibold ${active ? "bg-signal/15 text-signal" : "bg-white/5"}`}
                  >
                    <Icon size={19} />
                    <span className="flex-1 truncate">{n.label}</span>
                    {n.badge && (
                      <span className={`mono rounded-full px-1.5 text-[10.5px] leading-[18px] ${n.badge.alert ? "bg-bad text-white" : "bg-white/10 text-night-muted"}`}>{n.badge.text}</span>
                    )}
                  </Link>
                );
              })}
            </div>
            {extra && <div className="mt-3 flex flex-col gap-1 border-t border-white/10 pt-3">{extra}</div>}
          </div>
        </div>
      )}
    </>
  );
}
