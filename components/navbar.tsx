"use client"

import { useState, useEffect } from "react"
import { Search, Bell, ChevronDown, User } from "lucide-react"

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <nav
      className={`fixed top-0 z-50 w-full px-4 py-3 flex items-center justify-between transition-colors duration-500 md:px-12 ${
        scrolled ? "bg-netflix-black" : "bg-transparent"
      }`}
    >
      {/* Left: Logo + Nav Links */}
      <div className="flex items-center gap-6">
        {/* Netflix-style logo */}
        <h1 className="text-netflix-red text-2xl font-extrabold tracking-wider md:text-3xl select-none">
          NEXTFLIX
        </h1>

        <ul className="hidden items-center gap-4 md:flex">
          {["Home", "TV Shows", "Movies", "New & Popular", "My List"].map(
            (item) => (
              <li key={item}>
                <button className="text-sm text-netflix-light transition-colors hover:text-foreground">
                  {item}
                </button>
              </li>
            )
          )}
        </ul>

        {/* Mobile dropdown trigger */}
        <button className="flex items-center gap-1 text-sm text-netflix-light md:hidden">
          Browse <ChevronDown className="h-4 w-4" />
        </button>
      </div>

      {/* Right: Icons */}
      <div className="flex items-center gap-4">
        <button aria-label="Search" className="text-foreground transition-colors hover:text-netflix-light">
          <Search className="h-5 w-5" />
        </button>
        <button aria-label="Notifications" className="text-foreground transition-colors hover:text-netflix-light">
          <Bell className="h-5 w-5" />
        </button>
        <button
          aria-label="Profile"
          className="flex h-8 w-8 items-center justify-center rounded-sm bg-netflix-red"
        >
          <User className="h-5 w-5 text-primary-foreground" />
        </button>
      </div>
    </nav>
  )
}
