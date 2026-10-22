"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown, Menu, X } from "lucide-react";
import { categories } from "@/data/categories";
import { servicesIn, type CategoryId } from "@/data/services";
import { site } from "@/lib/site";
import { focus } from "@/lib/images";
import { getLenis } from "./SmoothScroll";
import Logo from "./Logo";

const plainLinks = [
  { href: "/sanctuary", label: "Sanctuary" },
  { href: "/journal", label: "Journal" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState<CategoryId | null>(null);
  const [mobile, setMobile] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const [prevPath, setPrevPath] = useState(pathname);
  if (prevPath !== pathname) {
    setPrevPath(pathname);
    setOpen(null);
    setMobile(false);
  }

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 8);
      setHidden(y > 240 && y > last);
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const lenis = getLenis();
    if (mobile) {
      lenis?.stop();
      document.documentElement.style.overflow = "hidden";
    } else {
      lenis?.start();
      document.documentElement.style.overflow = "";
    }
  }, [mobile]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(null);
        setMobile(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const enter = useCallback((id: CategoryId) => {
    clearTimeout(closeTimer.current);
    setOpen(id);
  }, []);
  const leave = useCallback(() => {
    closeTimer.current = setTimeout(() => setOpen(null), 160);
  }, []);

  const active = (href: string) => pathname === href || pathname.startsWith(href + "/");

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[transform,background-color,box-shadow] duration-500 ease-soft ${
          hidden && !open && !mobile ? "-translate-y-full" : "translate-y-0"
        } ${
          scrolled || open
            ? "bg-linen/90 shadow-[0_1px_0_rgb(91_67_142/0.08)] backdrop-blur-xl"
            : "bg-linen"
        }`}
        onMouseLeave={leave}
      >
        <div className="mx-auto flex h-[72px] max-w-[1440px] items-center justify-between gap-6 px-4 md:px-8 lg:h-20">
          <Link href="/" aria-label="Ranakami Wellness, home" className="shrink-0 py-2">
            <Logo />
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
            {categories.map((c) => (
              <div key={c.slug} onMouseEnter={() => enter(c.slug)}>
                <button
                  type="button"
                  aria-expanded={open === c.slug}
                  aria-controls={`mega-${c.slug}`}
                  onClick={() => setOpen(open === c.slug ? null : c.slug)}
                  className={`flex items-center gap-1 rounded-full px-4 py-2.5 text-[1.02rem] transition-colors duration-300 hover:text-plum ${
                    open === c.slug || active(`/${c.slug}`) ? "text-plum" : "text-ink"
                  }`}
                >
                  {c.name}
                  <ChevronDown
                    aria-hidden
                    className={`size-4 transition-transform duration-300 ${open === c.slug ? "rotate-180" : ""}`}
                  />
                </button>
                <AnimatePresence>
                  {open === c.slug && <MegaPanel id={c.slug} onEnter={() => enter(c.slug)} onLeave={leave} />}
                </AnimatePresence>
              </div>
            ))}
            {plainLinks.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onMouseEnter={leave}
                className={`rounded-full px-4 py-2.5 text-[1.02rem] transition-colors duration-300 hover:text-plum ${
                  active(l.href) ? "text-plum" : "text-ink"
                }`}
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={site.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-plum !min-h-11 !px-4 !py-2 sm:!px-5"
            >
              <span className="sm:hidden">Book</span>
              <span className="hidden sm:inline">Book a session</span>
            </a>
            <button
              type="button"
              className="grid size-12 place-items-center rounded-full text-plum lg:hidden"
              aria-label="Open menu"
              aria-expanded={mobile}
              onClick={() => setMobile(true)}
            >
              <Menu className="size-7" aria-hidden />
            </button>
          </div>
        </div>

      </header>

      <AnimatePresence>{mobile && <MobileMenu onClose={() => setMobile(false)} />}</AnimatePresence>
    </>
  );
}

function MegaPanel({ id, onEnter, onLeave }: { id: CategoryId; onEnter: () => void; onLeave: () => void }) {
  const cat = categories.find((c) => c.slug === id)!;
  const list = servicesIn(id);
  return (
    <motion.div
      id={`mega-${id}`}
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -6, transition: { duration: 0.15 } }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      className="absolute inset-x-0 top-full hidden border-t border-plum/10 bg-linen shadow-[0_30px_60px_-30px_rgb(46_34_64/0.35)] lg:block"
    >
      <div className="mx-auto grid max-w-[1440px] grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-10 px-8 py-8">
        <Link
          href={`/${cat.slug}`}
          className="group relative flex min-h-64 flex-col justify-end overflow-hidden rounded-[22px] p-7 text-cream"
        >
          <Image
            src={cat.cover}
            alt=""
            fill
            sizes="40vw"
            style={focus(cat.cover)}
            className="object-cover transition-transform duration-700 ease-soft group-hover:scale-105"
          />
          <span className="absolute inset-0 bg-gradient-to-t from-plum-deep/85 via-plum-deep/30 to-transparent" />
          <span className="relative text-3xl font-bold">{cat.name}</span>
          <span className="relative mt-1 max-w-sm text-cream/85">{cat.tagline}</span>
          <span className="relative mt-4 link-underline self-start font-bold">Explore all</span>
        </Link>
        <ul className="grid content-start gap-x-8 gap-y-1 sm:grid-cols-2">
          {list.map((s) => (
            <li key={s.slug}>
              <Link
                href={`/${s.slug}`}
                className="group flex items-baseline justify-between gap-4 rounded-xl px-4 py-3 transition-colors duration-200 hover:bg-lilac"
              >
                <span className="text-lg font-bold text-ink group-hover:text-plum">{s.name}</span>
                <span className="shrink-0 text-sm text-muted">{s.duration} min</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
}

function MobileMenu({ onClose }: { onClose: () => void }) {
  const [expanded, setExpanded] = useState<CategoryId | null>(null);
  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      initial={{ clipPath: "circle(0% at calc(100% - 40px) 36px)" }}
      animate={{ clipPath: "circle(150% at calc(100% - 40px) 36px)" }}
      exit={{ clipPath: "circle(0% at calc(100% - 40px) 36px)", transition: { duration: 0.35 } }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="on-dark fixed inset-0 z-[60] flex flex-col overflow-y-auto overscroll-contain bg-plum-deep text-cream lg:hidden"
      data-lenis-prevent
    >
      <div className="flex h-[72px] shrink-0 items-center justify-between px-4">
        <span className="text-3xl font-bold lowercase tracking-tight">ranakami</span>
        <button
          type="button"
          onClick={onClose}
          autoFocus
          aria-label="Close menu"
          className="grid size-12 place-items-center rounded-full"
        >
          <X className="size-7" aria-hidden />
        </button>
      </div>

      <nav aria-label="Mobile" className="flex flex-1 flex-col px-4 pb-6">
        {categories.map((c) => {
          const isOpen = expanded === c.slug;
          return (
            <div key={c.slug} className="border-b border-cream/12">
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setExpanded(isOpen ? null : c.slug)}
                className="flex w-full items-center justify-between py-4 text-left text-[1.9rem] font-bold lowercase tracking-tight"
              >
                {c.name}
                <ChevronDown
                  aria-hidden
                  className={`size-6 text-sage transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
                />
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.ul
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <li>
                      <Link href={`/${c.slug}`} onClick={onClose} className="block py-2 text-sage">
                        All {c.name.toLowerCase()}
                      </Link>
                    </li>
                    {servicesIn(c.slug).map((s) => (
                      <li key={s.slug}>
                        <Link
                          href={`/${s.slug}`}
                          onClick={onClose}
                          className="flex items-baseline justify-between py-2 text-lg text-cream/90"
                        >
                          {s.name}
                          <span className="text-sm text-cream/55">{s.duration} min</span>
                        </Link>
                      </li>
                    ))}
                    <li className="h-3" />
                  </motion.ul>
                )}
              </AnimatePresence>
            </div>
          );
        })}
        {plainLinks.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            onClick={onClose}
            className="border-b border-cream/12 py-4 text-[1.9rem] font-bold lowercase tracking-tight"
          >
            {l.label}
          </Link>
        ))}

        <div className="sticky bottom-0 -mx-4 mt-auto grid gap-3 bg-plum-deep px-4 pt-6 pb-1">
          <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-cream w-full">
            Book on WhatsApp
          </a>
          <p className="text-center text-sm text-cream/60">{site.hours.join(". ")}.</p>
        </div>
      </nav>
    </motion.div>
  );
}
