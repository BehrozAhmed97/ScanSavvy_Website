import Link from 'next/link'
import { Button } from '@/components/ui/Button'
import { ArrowRight, Check, Clock3, QrCode, UtensilsCrossed } from 'lucide-react'

const menuItems = [
  { name: 'Smoky chicken bowl', detail: 'Charred chicken · herbed rice', price: 'PKR 1,250', tone: 'from-[#f6b26b] to-[#d86b43]' },
  { name: 'Garden falafel plate', detail: 'Crisp falafel · tahini · greens', price: 'PKR 890', tone: 'from-[#b9ce8c] to-[#668b55]' },
]

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#fbfcf8] pt-24 pb-14 sm:pt-28 sm:pb-18 lg:pt-32 lg:pb-24" aria-labelledby="hero-heading">
      <div className="pointer-events-none absolute -right-40 -top-48 h-[38rem] w-[38rem] rounded-full bg-brand-teal/[0.055] blur-3xl" aria-hidden="true" />
      <div className="pointer-events-none absolute left-[38%] top-20 h-56 w-56 rounded-full bg-brand-coral/[0.06] blur-3xl" aria-hidden="true" />

      <div className="container-brand relative">
        <div className="grid items-center gap-12 lg:grid-cols-[1.02fr_.98fr] lg:gap-12 xl:gap-16">
          <div className="max-w-3xl animate-slide-up">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-brand-teal/15 bg-white/80 px-3.5 py-2 text-body-sm font-medium text-brand-teal-dark shadow-sm">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-teal/40" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-teal" />
              </span>
              Digital menus, made for hospitality
            </div>

            <h1 id="hero-heading" className="max-w-[12ch] text-display-xl font-semibold text-dark">
              A better menu starts with a scan.
            </h1>
            <p className="mt-6 max-w-xl text-body-lg text-gray-600 sm:text-xl">
              Give every guest a menu that feels like your brand. Update it in seconds, skip the reprints, and keep every order yours.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button size="lg" variant="primary" asChild>
                <Link href="/contact">Book a demo <ArrowRight className="h-5 w-5" aria-hidden="true" /></Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/platform">Explore the platform</Link>
              </Button>
            </div>

            <div className="mt-9 flex flex-wrap gap-x-7 gap-y-3 border-t border-gray-200 pt-5 text-body-sm text-gray-600">
              <span className="inline-flex items-center gap-2"><Check className="h-4 w-4 text-brand-teal" aria-hidden="true" /> Zero commission</span>
              <span className="inline-flex items-center gap-2"><Check className="h-4 w-4 text-brand-teal" aria-hidden="true" /> No app required</span>
              <span className="inline-flex items-center gap-2"><Check className="h-4 w-4 text-brand-teal" aria-hidden="true" /> Live menu updates</span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[760px] animate-scale-in" role="img" aria-label="Preview of a ScanSavvy digital restaurant menu">
            <div className="relative isolate min-h-[510px] overflow-hidden rounded-[2rem] bg-[#173a30] p-5 shadow-brand-lg sm:min-h-[580px] sm:p-8 lg:min-h-[630px]">
              <div className="absolute inset-0 -z-10 opacity-35" aria-hidden="true" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(255,255,255,.18) 1px, transparent 0)', backgroundSize: '22px 22px' }} />
              <div className="absolute -right-20 -top-28 -z-10 h-80 w-80 rounded-full bg-brand-teal/35 blur-3xl" aria-hidden="true" />
              <div className="absolute -bottom-24 -left-20 -z-10 h-72 w-72 rounded-full bg-brand-coral/20 blur-3xl" aria-hidden="true" />

              <div className="flex items-center justify-between text-white/70">
                <div className="flex items-center gap-2 text-body-sm font-medium">
                  <span className="grid h-8 w-8 place-items-center rounded-xl bg-white/10"><UtensilsCrossed className="h-4 w-4 text-white" aria-hidden="true" /></span>
                  ScanSavvy menu preview
                </div>
                <span className="hidden items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-caption text-white/85 sm:inline-flex"><span className="h-1.5 w-1.5 rounded-full bg-[#86d29b]" /> Live menu</span>
              </div>

              <div className="relative mx-auto mt-8 w-[min(76%,330px)] rotate-[-2deg] rounded-[2.1rem] border-[5px] border-[#10271f] bg-[#10271f] p-1.5 shadow-2xl sm:mt-9">
                <div className="overflow-hidden rounded-[1.65rem] bg-[#fbfaf6]">
                  <div className="flex items-center justify-between px-5 pb-2 pt-4 text-[10px] font-semibold text-gray-500">
                    <span>9:41</span><span className="flex gap-1"><i className="h-2 w-2 rounded-full bg-gray-400" /><i className="h-2 w-3 rounded-sm bg-gray-400" /></span>
                  </div>
                  <div className="px-5 pb-5">
                    <div className="flex items-center gap-3 border-b border-gray-200/80 pb-4">
                      <div className="grid h-11 w-11 place-items-center rounded-2xl bg-[#173a30] text-[#f4c28d]"><UtensilsCrossed className="h-5 w-5" aria-hidden="true" /></div>
                      <div><p className="font-display text-sm font-semibold text-dark">The Spice Route</p><p className="mt-0.5 text-[10px] text-gray-500">Modern Pakistani kitchen</p></div>
                    </div>
                    <div className="mt-4 flex gap-2 overflow-hidden text-[10px] font-semibold">
                      <span className="rounded-full bg-[#173a30] px-3 py-1.5 text-white">Popular</span>
                      <span className="rounded-full bg-gray-100 px-3 py-1.5 text-gray-600">Small plates</span>
                      <span className="rounded-full bg-gray-100 px-3 py-1.5 text-gray-600">Mains</span>
                    </div>
                    <div className="mt-5 flex items-center justify-between">
                      <h2 className="font-display text-xl font-semibold tracking-tight text-dark">Guest favourites</h2>
                      <span className="rounded-full bg-[#f2e8d8] px-2 py-1 text-[9px] font-semibold text-[#96613d]">Made fresh</span>
                    </div>
                    <div className="mt-3 space-y-3">
                      {menuItems.map((item) => (
                        <article key={item.name} className="flex gap-3 rounded-2xl border border-gray-200/80 bg-white p-2.5 shadow-sm">
                          <div className={`grid h-[4.4rem] w-[4.4rem] shrink-0 place-items-center overflow-hidden rounded-xl bg-gradient-to-br ${item.tone}`} aria-hidden="true">
                            <span className="grid h-10 w-10 place-items-center rounded-full border border-white/60 bg-white/45 shadow-inner"><UtensilsCrossed className="h-4 w-4 text-[#6b513b]" /></span>
                          </div>
                          <div className="min-w-0 flex-1 py-0.5">
                            <p className="truncate text-xs font-semibold text-dark">{item.name}</p>
                            <p className="mt-1 truncate text-[10px] text-gray-500">{item.detail}</p>
                            <p className="mt-2 text-[10px] font-bold text-brand-teal-dark">{item.price}</p>
                          </div>
                          <span className="mt-auto grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#edf3ee] text-lg leading-none text-brand-teal-dark" aria-hidden="true">+</span>
                        </article>
                      ))}
                    </div>
                    <div className="mt-4 flex items-center justify-center gap-2 rounded-xl bg-[#173a30] py-3 text-[11px] font-semibold text-white"><QrCode className="h-4 w-4" aria-hidden="true" /> Menu opens instantly — no app</div>
                  </div>
                </div>
              </div>

              <div className="absolute bottom-7 left-5 hidden items-center gap-3 rounded-2xl border border-white/10 bg-white p-3.5 shadow-xl sm:flex lg:bottom-9 lg:left-7">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#eff4ed] text-brand-teal"><Clock3 className="h-5 w-5" aria-hidden="true" /></span>
                <span><span className="block text-xs font-semibold text-dark">Updated in a tap</span><span className="mt-0.5 block text-[10px] text-gray-500">Changes go live right away</span></span>
              </div>
              <div className="absolute bottom-7 right-5 hidden h-24 w-24 rotate-[5deg] items-center justify-center rounded-2xl border-[5px] border-white bg-[#fbfaf6] shadow-xl sm:flex lg:bottom-10 lg:right-8" aria-hidden="true">
                <div className="grid h-[4.3rem] w-[4.3rem] grid-cols-5 grid-rows-5 gap-[3px] opacity-80">
                  {Array.from({ length: 25 }, (_, index) => <span key={index} className={(index * 7 + index % 3) % 5 < 2 ? 'rounded-[1px] bg-[#173a30]' : 'rounded-[1px] bg-[#dce5db]'} />)}
                </div>
              </div>
              <div className="absolute right-5 top-10 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-[10px] font-medium text-white/80 sm:right-8 sm:top-12">Your brand, front and centre</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
