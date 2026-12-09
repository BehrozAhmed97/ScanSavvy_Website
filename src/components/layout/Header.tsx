'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/Button'
import { BrandMark } from '@/components/ui/BrandMark'
import { cn } from '@/lib/utils'
import { Menu, X } from 'lucide-react'

const navigation = [
  { name: 'Solutions', href: '/solutions' },
  { name: 'Platform', href: '/platform' },
]

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-brand',
        isScrolled
          ? 'bg-white/95 backdrop-blur-xl shadow-sm border-b border-gray-200/80'
          : 'bg-white/90 backdrop-blur-xl border-b border-gray-200/60'
      )}
      role="banner"
    >
      <nav className="container-brand" aria-label="Main navigation">
        <div className="flex h-16 lg:h-20 items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-2 shrink-0"
            aria-label="ScanSavvy Home"
          >
            <BrandMark className="w-10 h-10" />
            <span className="font-display text-lg font-semibold tracking-tight text-dark sm:text-xl">
              ScanSavvy
            </span>
          </Link>

          <div className="hidden lg:flex lg:items-center lg:gap-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-body-sm font-medium text-gray-700 hover:text-brand-teal transition-colors duration-brand"
              >
                {item.name}
              </Link>
            ))}
            <Button variant="primary" size="sm" asChild>
              <Link href="/contact">Book a Demo</Link>
            </Button>
          </div>

          <button
            className="lg:hidden p-2 rounded-brand text-gray-600 hover:bg-gray-100 transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-menu"
            aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        <div
          id="mobile-menu"
          className={cn(
            'lg:hidden overflow-hidden transition-all duration-brand ease-brand',
            isMobileMenuOpen ? 'max-h-96 opacity-100 pb-6' : 'max-h-0 opacity-0'
          )}
          role="navigation"
          aria-label="Mobile navigation"
        >
          <div className="flex flex-col gap-4 pt-4">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="px-2 py-2 text-body font-medium text-gray-700 hover:text-brand-teal rounded-brand hover:bg-gray-50 transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {item.name}
              </Link>
            ))}
            <div className="pt-2 border-t border-gray-100">
              <Button variant="primary" fullWidth asChild>
                <Link href="/contact" onClick={() => setIsMobileMenuOpen(false)}>Book a Demo</Link>
              </Button>
            </div>
          </div>
        </div>
      </nav>
    </header>
  )
}
