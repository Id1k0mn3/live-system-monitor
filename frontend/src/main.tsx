import React from 'react'
import { createRoot } from 'react-dom/client'
import './style.css'
import { routeTree } from './routeTree.gen'
import { RouterProvider, createRouter } from '@tanstack/react-router'
import '@radix-ui/themes/styles.css'
import '@radix-ui/themes/styles.css'
import '@radix-ui/themes/styles.css'
import '@radix-ui/themes/styles.css'
import '@radix-ui/themes/styles.css'

const container = document.getElementById('root')

const root = createRoot(container!)
const router = createRouter({ routeTree })
declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}

root.render(
  <React.StrictMode>
    <div id="App">
      <RouterProvider router={router}></RouterProvider>
    </div>
  </React.StrictMode>
)
