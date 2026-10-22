'use client'

import { useState } from 'react'
import { profileLinks, sectionLinks } from '@/content/nav'
import { cn } from '@/lib/cn'

export function MobileMenu() {
  const [open, setOpen] = useState(false)

  return (
    <div className="sm:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? 'Close menu' : 'Open menu'}
        onClick={() => setOpen(!open)}
        className="-mr-2 flex size-11 items-center justify-center rounded-lg"
      >
        <span aria-hidden="true" className="relative block h-3 w-5">
          <span
            className={cn('absolute left-0 h-0.5 w-5 rounded-full bg-ink transition-transform', {
              'top-0': !open,
              'top-1.25 rotate-45': open,
            })}
          />
          <span
            className={cn('absolute left-0 h-0.5 w-5 rounded-full bg-ink transition-transform', {
              'bottom-0': !open,
              'bottom-1.25 -rotate-45': open,
            })}
          />
        </span>
      </button>
      {open && (
        <div id="mobile-menu" className="absolute inset-x-0 top-full border-b border-line bg-page px-4 pb-6 shadow-lg">
          <ul className="flex flex-col">
            {sectionLinks.map((link) => (
              <li key={link.href} className="border-b border-line">
                <a href={link.href} onClick={() => setOpen(false)} className="flex h-14 items-center text-lg font-medium">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <ul className="mt-5 flex gap-3">
            {profileLinks.map((link) => (
              <li key={link.href} className="flex-1">
                <a
                  href={link.href}
                  className="flex h-11 items-center justify-center rounded-lg border border-line bg-card text-sm font-medium"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}
