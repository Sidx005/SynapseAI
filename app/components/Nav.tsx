"use client"

import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import React, { useState } from "react"
import { FaGithub, FaBars, FaTimes } from "react-icons/fa"

const Nav = () => {
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)

  const links = [
    { href: "/", label: "Home" },
    { href: "/dashboard", label: "Dashboard" },
    { href: "/docs", label: "Docs", visit: "/Visit.png" },
  ]

  return (
    <>
      {/* Desktop Navbar */}
      <nav className="sticky z-50 top-0 p-5 left-0 w-full justify-between hidden md:flex items-center bg-transparent">
        <div className="h-fit w-fit flex items-center justify-center gap-3">
          <Image src={"/Logo.png"} alt="logo" width={40} height={40} />
          <p>Synapse</p>
        </div>
        <div className="h-fit w-fit py-2 px-5 hidden md:flex justify-center gap-5 items-center bg-transparent backdrop-blur-md rounded-full">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`
                relative z-50 px-5 flex items-center justify-center gap-5 text-lg py-2
                ${link.label === "Docs"
                  ? "rounded-full text-black after:content-[''] after:absolute after:inset-0 after:rounded-full after:bg-gradient-to-br after:from-cyan-500 after:to-[#00FF7F] after:-z-10 bg-white"
                  : "text-white"}
              `}
            >
              {link.label}
              {link.visit && <Image src={link.visit} alt="visit" width={20} height={20} />}
            </Link>
          ))}
        </div>
        <Link
          className="flex px-5 text-lg text-white py-2 rounded-md border border-transparent border-t-neutral-300 items-center gap-2 bg-gradient-to-br from-neutral-800 to-neutral-900"
          href={"/"}
        >
          <FaGithub /> Repo
        </Link>
      </nav>

      {/* Mobile Bottom Navbar */}
      <div className="fixed w-fit gap-20 bg-white bottom-3 left-1/2 -translate-x-1/2 z-50 md:hidden flex items-center justify-between   backdrop-blur-lg px-5 py-3 rounded-full shadow-lg">
        <Image src={"/Logo.png"} alt="logo" width={30} height={30} />
        <button
          onClick={() => setMenuOpen(true)}
          className="text-black text-2xl"
        >
          <FaBars />
        </button>
      </div>

      {/* Slide-in Menu */}
      <div
        className={`fixed top-0 right-0 h-full w-3/4 bg-neutral-900 text-white z-50 transform transition-transform duration-300 ${menuOpen ? "translate-x-0" : "translate-x-full"}`}
      >
        <div className="flex justify-between items-center p-5 border-b border-neutral-700">
          <p className="text-lg font-semibold">Menu</p>
          <button
            onClick={() => setMenuOpen(false)}
            className="text-2xl text-white"
          >
            <FaTimes />
          </button>
        </div>

        <div className="flex flex-col gap-5 p-5">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className={`text-lg ${pathname === link.href ? "text-cyan-400" : "text-white"}`}
            >
              {link.label}
            </Link>
          ))}

          <Link
            href="/"
            onClick={() => setMenuOpen(false)}
            className="flex px-5 text-lg text-white py-2 rounded-md border border-transparent border-t-neutral-300 items-center gap-2 bg-gradient-to-br from-neutral-800 to-neutral-900"
          >
            <FaGithub /> Repo
          </Link>
        </div>
      </div>
    </>
  )
}

export default Nav
