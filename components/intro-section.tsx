import Image from 'next/image'
import me from '@/public/me.jpg'
import { ButtonLink } from './button-link'
import { GitHubIcon } from './github-icon'
import { LinkedInIcon } from './linkedin-icon'

// Phones put a small photo beside the heading; desktop gives it its own column.
export function IntroSection() {
  return (
    <section id="top" className="px-4 pt-10 pb-10 sm:px-6 sm:pt-24 sm:pb-28">
      <div className="mx-auto grid max-w-page grid-cols-[auto_1fr] items-center gap-x-5 gap-y-5 md:grid-cols-[1fr_auto] md:gap-x-16">
        <Image
          src={me}
          alt="Hugo Jeller"
          priority
          sizes="(min-width: 768px) 256px, 80px"
          className="size-20 rounded-2xl object-cover md:col-start-2 md:row-span-3 md:row-start-1 md:size-64 md:rounded-3xl"
        />
        <h1 className="text-4xl font-semibold tracking-tight sm:text-6xl md:col-start-1 md:row-start-1">
          Hi, I&apos;m Hugo.
        </h1>
        <p className="col-span-2 max-w-xl text-lg leading-relaxed text-muted sm:text-xl md:col-span-1 md:col-start-1">
          Software engineer at CESAR, in Campo Grande, Brazil. I build web apps and infrastructure at work, side
          projects at home, and I brew beer.
        </p>
        <div className="col-span-2 hidden flex-wrap gap-3 md:col-span-1 md:col-start-1 md:flex">
          <ButtonLink href="https://github.com/HugoJF" primary>GitHub</ButtonLink>
          <ButtonLink href="https://www.linkedin.com/in/hugo-jeller-ferreira/">LinkedIn</ButtonLink>
        </div>
        {/* Phones already have these in the menu; a quiet link row reads lighter than two buttons. */}
        <ul className="col-span-2 flex flex-wrap gap-x-6 gap-y-2 text-muted md:hidden">
          <li>
            <a href="https://github.com/HugoJF" className="flex h-11 items-center gap-2 hover:text-ink">
              <GitHubIcon className="size-5" />
              HugoJF
            </a>
          </li>
          <li>
            <a href="https://www.linkedin.com/in/hugo-jeller-ferreira/" className="flex h-11 items-center gap-2 hover:text-ink">
              <LinkedInIcon className="size-5" />
              hugo-jeller-ferreira
            </a>
          </li>
        </ul>
      </div>
    </section>
  )
}
