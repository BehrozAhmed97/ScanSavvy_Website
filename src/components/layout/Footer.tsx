import Link from 'next/link'
import { BrandMark } from '@/components/ui/BrandMark'
import { ArrowUpRight, Mail, MapPin, MessageCircle } from 'lucide-react'

const productLinks = [
  { name: 'Platform', href: '/platform' },
  { name: 'All solutions', href: '/solutions' },
  { name: 'Restaurants', href: '/solutions/restaurants' },
  { name: 'Cafes', href: '/solutions/cafes' },
]

export function Footer() {
  return (
    <footer className="bg-[#173a30] text-white" role="contentinfo">
      <div className="container-brand py-14 sm:py-16 lg:py-20">
        <div className="grid gap-12 border-b border-white/15 pb-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_.7fr_.9fr] lg:gap-16 lg:pb-16">
          <div className="max-w-md">
            <Link href="/" className="mb-5 inline-flex items-center gap-3" aria-label="ScanSavvy home">
              <BrandMark className="h-10 w-10 text-white" />
              <span className="font-display text-2xl font-semibold tracking-tight">ScanSavvy</span>
            </Link>
            <p className="max-w-sm text-body text-white/70">
              Digital menus that make every guest experience feel like your brand.
            </p>
            <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-body-sm text-white/55">
              <span className="inline-flex items-center gap-2"><MapPin className="h-4 w-4" aria-hidden="true" /> Karachi, Pakistan</span>
              <span>Serving venues nationwide</span>
            </div>
          </div>

          <nav aria-label="Product links">
            <h2 className="mb-4 font-display text-sm font-semibold text-white">Explore</h2>
            <ul className="space-y-3" role="list">
              {productLinks.map((link) => (
                <li key={link.name}><Link href={link.href} className="text-body-sm text-white/65 transition-colors hover:text-white">{link.name}</Link></li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="mb-4 font-display text-sm font-semibold text-white">Talk to our team</h2>
            <p className="mb-5 max-w-xs text-body-sm text-white/65">Tell us about your venue. We’ll help you find the right setup.</p>
            <a href="mailto:scansavvyteam@gmail.com" className="mb-3 inline-flex items-center gap-2 text-body-sm text-white/85 transition-colors hover:text-white">
              <Mail className="h-4 w-4 text-[#f28b68]" aria-hidden="true" /> scansavvyteam@gmail.com
            </a>
            <a
              href="https://wa.me/923288953177?text=Hi%20ScanSavvy%2C%20I%27d%20like%20to%20book%20a%20demo"
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-fit items-center gap-2 rounded-full border border-white/20 px-4 py-2.5 text-body-sm font-medium text-white transition-colors hover:border-white/45 hover:bg-white/5"
            >
              <MessageCircle className="h-4 w-4 text-[#f28b68]" aria-hidden="true" /> WhatsApp us <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-4 pt-6 text-caption text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} ScanSavvy. All rights reserved.</p>
          <Link href="/privacy" className="transition-colors hover:text-white/80">Privacy policy</Link>
        </div>
      </div>
    </footer>
  )
}
