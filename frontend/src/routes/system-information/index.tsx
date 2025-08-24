import { createFileRoute } from '@tanstack/react-router'
import { SYSTEM_INFORMATION } from '../../constants'
import { SystemInformation } from '../../pages/SystemInformation/SystemInformation'

export const Route = createFileRoute(`${SYSTEM_INFORMATION}/`)({
  component: RouteComponent,
})

function RouteComponent() {
  return <SystemInformation />
}
