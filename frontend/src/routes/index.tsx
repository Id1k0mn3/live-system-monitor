import { createFileRoute } from '@tanstack/react-router'
import { HOMEPAGE } from '../constants'
import { HomePage } from '../pages/Home/Home'

export const Route = createFileRoute(HOMEPAGE)({
  component: RouteComponent,
})

function RouteComponent() {
  return <HomePage />
}
