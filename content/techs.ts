import type { StaticImageData } from 'next/image'
import typescript from '@/public/logos/typescript.svg'
import react from '@/public/logos/react.svg'
import nextjs from '@/public/logos/nextjs.svg'
import tailwindcss from '@/public/logos/tailwindcss.svg'
import php from '@/public/logos/php.svg'
import laravel from '@/public/logos/laravel.svg'
import aws from '@/public/logos/aws.svg'
import terraform from '@/public/logos/terraform.svg'
import docker from '@/public/logos/docker.svg'
import postgresql from '@/public/logos/postgresql.svg'
import redis from '@/public/logos/redis.svg'
import python from '@/public/logos/python.svg'

export interface Tech {
  name: string
  logo: StaticImageData
  /** Logo is mostly dark; flip its lightness (keeping hues) in dark mode. */
  invertOnDark?: boolean
}

// Imported rather than referenced by path so each logo gets a content-hashed, long-cached URL.
export const techs: Tech[] = [
  { name: 'TypeScript', logo: typescript },
  { name: 'React', logo: react },
  { name: 'Next.js', logo: nextjs, invertOnDark: true },
  { name: 'Tailwind CSS', logo: tailwindcss },
  { name: 'PHP', logo: php },
  { name: 'Laravel', logo: laravel },
  { name: 'AWS', logo: aws, invertOnDark: true },
  { name: 'Terraform', logo: terraform },
  { name: 'Docker', logo: docker },
  { name: 'PostgreSQL', logo: postgresql },
  { name: 'Redis', logo: redis },
  { name: 'Python', logo: python },
]
