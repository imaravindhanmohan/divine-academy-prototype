import { Navigate, Outlet } from "react-router-dom"

import { useUserStore } from "../../hooks/useUserStore"
import type { UserRole } from "../../types/roles"

interface RoleRouteProps {
  allowedRoles: UserRole[]
}

function RoleRoute({ allowedRoles }: RoleRouteProps) {
  const { currentUser } = useUserStore()

  if (!currentUser) {
    return <Navigate to="/login" replace />
  }

  if (!allowedRoles.includes(currentUser.role)) {
    return <Navigate to="/dashboard" replace />
  }

  return <Outlet />
}

export default RoleRoute
