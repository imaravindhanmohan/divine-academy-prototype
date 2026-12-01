import { Navigate, Outlet } from "react-router-dom"

import { useUserStore } from "../../hooks/useUserStore"

function ProtectedRoute() {
  const { currentUser } = useUserStore()

  if (!currentUser) {
    return <Navigate to="/login" replace />
  }

  return <Outlet />
}

export default ProtectedRoute
