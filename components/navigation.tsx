"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"
import { useState } from "react"

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="font-bold text-2xl bg-gradient-to-r from-orange-500 to-pink-500 bg-clip-text text-transparent">
            MAC
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/" className="font-semibold hover:text-orange-500 transition-colors">
              홈
            </Link>
            <Link href="/members" className="font-semibold hover:text-orange-500 transition-colors">
              길드원
            </Link>
            <Link href="/championships" className="font-semibold hover:text-orange-500 transition-colors">
              종족최강전
            </Link>
            <Link href="/voice" className="font-semibold hover:text-orange-500 transition-colors">
              음성채팅
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden py-4 space-y-4 animate-in slide-in-from-top-2">
            <Link
              href="/"
              className="block font-semibold hover:text-orange-500 transition-colors"
              onClick={() => setIsOpen(false)}
            >
              홈
            </Link>
            <Link
              href="/members"
              className="block font-semibold hover:text-orange-500 transition-colors"
              onClick={() => setIsOpen(false)}
            >
              길드원
            </Link>
            <Link
              href="/championships"
              className="block font-semibold hover:text-orange-500 transition-colors"
              onClick={() => setIsOpen(false)}
            >
              종족최강전
            </Link>
            <Link
              href="/voice"
              className="block font-semibold hover:text-orange-500 transition-colors"
              onClick={() => setIsOpen(false)}
            >
              음성채팅
            </Link>
          </div>
        )}
      </div>
    </nav>
  )
}
