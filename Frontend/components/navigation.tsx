"use client"

import Link from "next/link"
import Image from "next/image"
import { Menu, X } from "lucide-react"
import { useState } from "react"
import { useAccount } from "wagmi"
import { WalletConnectButton } from "@/components/wallet-connect-button"

export default function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const { isConnected } = useAccount()

  return (
    <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 flex-shrink-0">
            <Image src="/Anura.png" alt="OpenYield Logo" width={32} height={32} className="w-8 h-8 object-contain" />
            <span className="font-bold text-lg hidden sm:inline">OpenYield</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <Link href="/#how-it-works" className="text-sm text-muted-foreground hover:text-foreground transition">
              How It Works
            </Link>
            <Link href="/#features" className="text-sm text-muted-foreground hover:text-foreground transition">
              Features
            </Link>
            <Link href="/public-goods" className="text-sm text-muted-foreground hover:text-foreground transition">
              Impact
            </Link>
            {isConnected && (
              <>
                <Link href="/business" className="text-sm text-muted-foreground hover:text-foreground transition">
                  Business
                </Link>
                <Link href="/investor" className="text-sm text-muted-foreground hover:text-foreground transition">
                  Investor
                </Link>
              </>
            )}
          </div>

          {/* Connect Wallet */}
          <div className="hidden md:block">
            <WalletConnectButton />
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden p-2" onClick={() => setMobileMenuOpen(!mobileMenuOpen)} aria-label="Toggle menu">
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden pb-4 space-y-3 border-t border-border pt-4">
            <Link
              href="/#how-it-works"
              className="block text-sm text-muted-foreground hover:text-foreground py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              How It Works
            </Link>
            <Link
              href="/#features"
              className="block text-sm text-muted-foreground hover:text-foreground py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              Features
            </Link>
            <Link
              href="/public-goods"
              className="block text-sm text-muted-foreground hover:text-foreground py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              Impact
            </Link>
            {isConnected && (
              <>
                <Link
                  href="/business"
                  className="block text-sm text-muted-foreground hover:text-foreground py-2"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Business
                </Link>
                <Link
                  href="/investor"
                  className="block text-sm text-muted-foreground hover:text-foreground py-2"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Investor
                </Link>
              </>
            )}
            <div className="pt-2">
              <WalletConnectButton />
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
