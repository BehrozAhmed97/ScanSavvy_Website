import { cn } from '@/lib/utils'

export function BrandMark({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      className={cn('text-brand-teal', className)}
      fill="none"
      aria-hidden="true"
    >
      <g stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="4">
        {/* Scan frame */}
        <path d="M24 12h-8a4 4 0 0 0-4 4v8M40 12h8a4 4 0 0 1 4 4v8M52 40v8a4 4 0 0 1-4 4h-8M24 52h-8a4 4 0 0 1-4-4v-8" />
        {/* Serving cloche */}
        <path d="M20 36a12 12 0 0 1 24 0M17 40h30M21 46h22M32 24v-2" />
      </g>
      <circle cx="32" cy="19" r="3" fill="currentColor" />
      <circle cx="48" cy="30" r="3" fill="#E66E4A" />
    </svg>
  )
}
