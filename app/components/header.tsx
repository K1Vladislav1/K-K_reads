"use client";

import {Navbar, NavbarBrand, NavbarContent,NavbarItem, Link,} from "@heroui/react";

import { Search, ShoppingCart, Bookmark, ClipboardList, User, Menu,} from "lucide-react";

import Image from "next/image";

export default function Header() {

  // === МАССИВ ДЛЯ НАВИГАЦИИ ===
  const navItems = [
    { href: "/cart", label: "Корзина", icon: <ShoppingCart className="w-6 h-6" /> },
    { href: "/orders", label: "Заказы", icon: <ClipboardList className="w-6 h-6" /> },
    { href: "/favorites", label: "Избранное", icon: <Bookmark className="w-6 h-6" /> },
    { href: "/profile", label: "Профиль", icon: <User className="w-6 h-6" /> },
  ];

  return (
    <Navbar
      maxWidth="xl"
      shouldHideOnScroll={false}
      className="bg-[#1976D2] text-white px-6 py-3 shadow-md"
    >
      {/* === ЛОГОТИП, НАЗВАНИЕ И КАТАЛОГ === */}
      <NavbarContent justify="center" className="flex items-center gap-4 flex-1">
        <NavbarBrand className="flex items-center justify-center gap-4">
          <Image src="/iconk.png" alt="K&K Reads" width={50} height={50} />
          <p className="font-bold text-2xl text-white">K&K Reads</p>

          <button className="ml-4 bg-[#1565C0] hover:bg-[#0D47A1] transition text-white px-5 py-3 rounded-lg flex items-center gap-2 text-base font-semibold">
            <Menu className="w-5 h-5" />
            Каталог
          </button>
        </NavbarBrand>
      </NavbarContent>

      {/* === ПОЛЕ ПОИСКА === */}
      <NavbarContent justify="center" className="flex-1">
        <NavbarItem className="flex-1 max-w-4xl w-full">
          <div className="flex w-full bg-white rounded-lg overflow-hidden border-2 border-transparent focus-within:border-blue-300">
            <input
              type="text"
              placeholder="Я ищу..."
              className="flex-1 px-4 py-3 text-gray-800 outline-none text-base w-full"
            />
            <button className="bg-[#1565C0] px-6 hover:bg-[#0D47A1] transition">
              <Search className="w-5 h-5 text-white" />
            </button>
          </div>
        </NavbarItem>
      </NavbarContent>

      {/* === НАВИГАЦИЯ С MAP() === */}
      <NavbarContent justify="end" className="flex items-center gap-6">
        {navItems.map((item) => (
          <NavbarItem key={item.href}>
            <Link
              href={item.href}
              className="flex flex-col items-center hover:opacity-80 transition text-white gap-1"
            >
              {item.icon}
              <span className="text-sm font-medium">{item.label}</span>
            </Link>
          </NavbarItem>
        ))}
      </NavbarContent>
    </Navbar>
  );
}
