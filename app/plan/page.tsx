import type { Metadata } from 'next'
import { NavigatorFile } from '@/components/navigator-file'
import { PageShell } from '@/components/page-shell'

export const metadata: Metadata = {
  title: 'Navigator’s File Builder',
  description:
    'Build your family preparedness file — meeting points, contacts, each person’s needs, a 72-hour kit and this month’s skill — then download it as a PDF.',
}

export default function PlanPage() {
  return (
    <PageShell
      eyebrow="Navigator’s File · Free"
      title={
        <>
          The plan your family <em className="italic">keeps</em>.
        </>
      }
      intro="Fill it in once, download it as a PDF for the fridge and the go-bag, and send the link to everyone who should add their part."
    >
      <NavigatorFile />
    </PageShell>
  )
}
