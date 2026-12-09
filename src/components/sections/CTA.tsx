import Link from 'next/link'
import { Button } from '@/components/ui/Button'
import { ArrowRight, MessageCircle } from 'lucide-react'

export function CTA() {
  return (
    <section className="section-py" aria-labelledby="cta-heading">
      <div className="container-brand">
        <div className="relative isolate grid overflow-hidden rounded-[2rem] bg-[#173a30] px-7 py-10 text-white sm:px-10 sm:py-12 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-12 lg:px-16 lg:py-16">
          <div className="absolute inset-0 -z-10 opacity-25" aria-hidden="true" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(255,255,255,.24) 1px, transparent 0)', backgroundSize: '20px 20px' }} />
          <div className="absolute -right-20 -top-28 -z-10 h-80 w-80 rounded-full bg-brand-teal/35 blur-3xl" aria-hidden="true" />
          <div className="absolute -bottom-32 left-[35%] -z-10 h-72 w-72 rounded-full bg-brand-coral/20 blur-3xl" aria-hidden="true" />

          <div className="max-w-3xl">
            <p className="mb-3 text-body-sm font-semibold text-[#9dd3b6]">Good service starts before the first bite</p>
            <h2 id="cta-heading" className="max-w-[18ch] text-display-md font-semibold text-white sm:text-display-lg">
              Let’s make your menu easier to run.
            </h2>
            <p className="mt-4 max-w-xl text-body-lg text-white/70">
              Tell us about your venue. We’ll show you a simple setup that fits the way your team works.
            </p>
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:mt-0 lg:flex-col">
            <Button size="lg" variant="secondary" className="bg-white !text-[#173a30] hover:bg-gray-100" asChild>
              <Link href="/contact">Book a free demo <ArrowRight className="h-5 w-5" aria-hidden="true" /></Link>
            </Button>
            <a
              href="https://wa.me/923000000000?text=Hi%20ScanSavvy%2C%20I%27d%20like%20a%20demo"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 px-6 py-3.5 text-body-sm font-semibold text-white transition-colors hover:border-white/50 hover:bg-white/5"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" /> WhatsApp us
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
