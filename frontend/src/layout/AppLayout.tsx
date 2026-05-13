import { Outlet } from 'react-router-dom'
import { Sidebar } from './Sidebar'

export function AppLayout() {
  return (
    <>
      <Sidebar />
      <Outlet />
    </>
  )
}
