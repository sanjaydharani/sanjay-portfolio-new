import type { Metadata } from 'next'
import { ProjectShowcase } from '@/components/projects/project-showcase'
import { CtvoraProjectShowcase } from '@/components/projects/ctvora-project-showcase'
import { ContactCta } from '@/components/contact-cta'

export const metadata: Metadata = {
  title: 'Projects',
  description:
    'Selected projects by CT Sanjay: Bright Path Academy, an education website, and CTVORA Business, a retail management SaaS application.',
}

export default function ProjectsPage() {
  return (
    <>
      <ProjectShowcase />
      <CtvoraProjectShowcase />
      <ContactCta />
    </>
  )
}
