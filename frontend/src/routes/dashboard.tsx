import { createFileRoute } from '@tanstack/react-router'
import { DASHBOARD } from '../constants'

export const Route = createFileRoute(DASHBOARD)({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/dashboard"!</div>
}
