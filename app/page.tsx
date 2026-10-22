import { SiteNav } from '@/components/site-nav'
import { IntroSection } from '@/components/intro-section'
import { BrewingSection } from '@/components/brewing-section'
import { ProjectsSection } from '@/components/projects-section'
import { StackSection } from '@/components/stack-section'
import { WorkSection } from '@/components/work-section'
import { EducationSection } from '@/components/education-section'
import { SiteFooter } from '@/components/site-footer'
import { fetchBrewMenu } from '@/lib/brejas'

export default async function HomePage() {
  const menu = await fetchBrewMenu()

  return (
    <>
      <SiteNav />
      <main>
        <IntroSection />
        <BrewingSection menu={menu} />
        <ProjectsSection />
        <StackSection />
        <WorkSection />
        <EducationSection />
      </main>
      <SiteFooter />
    </>
  )
}
