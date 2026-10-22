export interface NavLink {
  href: string
  label: string
}

export const sectionLinks: NavLink[] = [
  { href: '#brewing', label: 'Brewing' },
  { href: '#projects', label: 'Projects' },
  { href: '#stack', label: 'Stack' },
  { href: '#work', label: 'Work' },
]

export const profileLinks: NavLink[] = [
  { href: 'https://github.com/HugoJF', label: 'GitHub' },
  { href: 'https://www.linkedin.com/in/hugo-jeller-ferreira/', label: 'LinkedIn' },
]
