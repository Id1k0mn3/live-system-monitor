import { createRootRoute, Link, Outlet } from '@tanstack/react-router'
import {
  HOMEPAGE,
  DASHBOARD,
  SYSTEM_INFORMATION,
  ACTIVE_PROCESSES,
} from '../constants'

const MenuItems = [
  {
    route: HOMEPAGE,
    text: 'Home',
  },
  {
    route: DASHBOARD,
    text: 'Dashboard',
  },
  {
    route: SYSTEM_INFORMATION,
    text: 'System Information',
  },
  {
    route: ACTIVE_PROCESSES,
    text: 'Active Processes',
  },
]

export const Route = createRootRoute({
  component: () => (
    <div className="flex gap-4 p-8 bg-white">
      <div className="p-4 flex w-3xs h-167 flex-col gap-2 bg-black rounded-xl">
        {MenuItems.map(({ route, text }) => (
          <Link
            key={route}
            to={route}
            className="[&.active]:font-bold [&]:text-white"
          >
            {text}
          </Link>
        ))}
      </div>
      <div className="w-full h-167 bg-black rounded-xl p-10">
        <Outlet />
      </div>
    </div>
  ),
})
