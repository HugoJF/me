import { education } from '@/content/education'
import { papers } from '@/content/papers'
import { Section } from './section'

export function EducationSection() {
  return (
    <Section id="education" band className="grid gap-16 md:grid-cols-2">
      <div className="flex flex-col gap-8">
        <h2 className="text-3xl font-semibold tracking-tight">Education</h2>
        <ul className="flex flex-col gap-6">
          {education.map((entry) => (
            <li key={entry.school} className="flex flex-col gap-1">
              <span className="font-semibold">{entry.degree} · {entry.school}</span>
              <p className="text-muted">{entry.note}</p>
            </li>
          ))}
        </ul>
      </div>
      <div className="flex flex-col gap-8">
        <h2 className="text-3xl font-semibold tracking-tight">Papers</h2>
        <ul className="flex flex-col gap-6">
          {papers.map((paper) => (
            <li key={paper.title} className="flex flex-col gap-1">
              <a href={paper.url} className="font-semibold hover:text-accent">{paper.title}</a>
              <p className="text-muted">{paper.authors}</p>
              <p className="text-sm text-subtle">{paper.venue}, {paper.year}</p>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}
