import { createFileRoute } from '@tanstack/react-router'
import { ActiveProcess } from '../pages/ActiveProcess/ActiveProcess'
import { ACTIVE_PROCESSES } from '../constants'

export const Route = createFileRoute(ACTIVE_PROCESSES)({
  component: RouteComponent,
})

function RouteComponent() {
  return <ActiveProcess />
}
