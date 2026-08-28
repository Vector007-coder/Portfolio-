import { Hero } from '@/components/Hero'
import { WorkIndex } from '@/components/WorkIndex'
import { AboutSection } from '@/components/AboutSection'
import { Capabilities } from '@/components/Capabilities'
import { SetupChecklist } from '@/components/SetupChecklist'

export default function HomePage() {
  return (
    <>
      <Hero />
      <WorkIndex />
      <AboutSection />
      <Capabilities />
      <SetupChecklist />
    </>
  )
}
