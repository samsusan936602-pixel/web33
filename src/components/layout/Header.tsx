"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, ShoppingBag, Search, User } from "lucide-react";
import { useCartStore } from "@/lib/store";
import { siteConfig, navLinks } from "@/config/site";

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const items = useCartStore((s) => s.items);
  const openCart = useCartStore((s) => s.openCart);
  const itemCount = items.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[var(--color-primary-dark)] text-white">
      <div className="container-custom">
        <div className="flex h-[4.25rem] items-center justify-between md:h-[4.5rem]">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <span className="text-xl font-bold tracking-[-0.05em] sm:text-2xl" style={{ fontFamily: "var(--font-display)" }}>
              {siteConfig.name}
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden items-center gap-7 xl:flex">
            {navLinks.slice(0, 3).map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-xs font-bold uppercase tracking-[0.08em] text-white/80 transition-colors hover:text-[var(--color-accent)]"
              >
                {link.label}
              </Link>
            ))}
            <div className="relative group">
              <button className="text-xs font-bold uppercase tracking-[0.08em] text-white/80 transition-colors hover:text-[var(--color-accent)]">
                Categories
              </button>
              <div className="invisible absolute left-0 top-full mt-3 w-56 border border-[var(--color-border)] bg-white py-2 opacity-0 shadow-xl transition-all duration-200 group-hover:visible group-hover:opacity-100">
                {navLinks.slice(3, -2).map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="block px-4 py-2.5 text-sm text-[var(--color-text)] transition-colors hover:bg-[var(--color-background)] hover:text-[var(--color-primary)]"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
            {navLinks.slice(-2).map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-xs font-bold uppercase tracking-[0.08em] text-white/80 transition-colors hover:text-[var(--color-accent)]"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Right Icons */}
          <div className="flex items-center gap-1">
            <Link href="/shop"
              className="p-2.5 transition-colors hover:text-[var(--color-accent)]"
              aria-label="Search"
            >
              <Search size={20} />
            </Link>
            <Link
              href="/auth/login"
              className="p-2.5 transition-colors hover:text-[var(--color-accent)]"
              aria-label="Account"
            >
              <User size={20} />
            </Link>
            <button
              onClick={openCart}
              className="relative p-2.5 transition-colors hover:text-[var(--color-accent)]"
              aria-label="Cart"
            >
              <ShoppingBag size={22} />
              {itemCount > 0 && (
                <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-[var(--color-accent)] text-xs font-bold text-[var(--color-primary-dark)]">
                  {itemCount}
                </span>
              )}
            </button>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="p-2.5 transition-colors hover:text-[var(--color-accent)] xl:hidden"
              aria-label="Menu"
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        {mobileOpen && (
          <nav className="animate-fade-in border-t border-white/10 pb-4 pt-3 xl:hidden">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="block py-2 text-sm font-medium text-white/85 transition-colors hover:text-[var(--color-accent)]"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/auth/login"
              onClick={() => setMobileOpen(false)}
              className="block py-2 text-sm font-medium text-white/85 transition-colors hover:text-[var(--color-accent)]"
            >
              Account
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
}
