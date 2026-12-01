import { Routes, Route } from "react-router-dom"

import MainLayout from "../layouts/MainLayout"
import PublicLayout from "../layouts/PublicLayout"
import ProtectedRoute from "../components/auth/ProtectedRoute"
import RoleRoute from "../components/auth/RoleRoute"

import Home from "../pages/Home"
import About from "../pages/About"
import Branches from "../pages/Branches"
import Programs from "../pages/Programs"
import Gallery from "../pages/Gallery"
import Contact from "../pages/Contact"

import Dashboard from "../pages/Dashboard"
import Students from "../pages/Students"
import StudentForm from "../pages/StudentForm"
import StudentDetails from "../pages/StudentDetails"
import StudentEdit from "../pages/StudentEdit"
import Instructors from "../pages/Instructors"
import Attendance from "../pages/Attendance"
import Promotions from "../pages/Promotions"
import Rankings from "../pages/Rankings"
import Login from "../pages/Login"

function AppRoutes() {
  return (
    <MainLayout>
      <PublicLayout>
        <Routes>
          <Route path="/login" element={<Login />} />
          {/* Public Website */}
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/branches" element={<Branches />} />
          <Route path="/programs" element={<Programs />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/contact" element={<Contact />} />

          {/* Protected Management */}
          <Route element={<ProtectedRoute />}>
            <Route path="/dashboard" element={<Dashboard />} />

            {/* Students */}
            <Route path="/students" element={<Students />} />

            <Route
              path="/students/:studentId"
              element={<StudentDetails />}
            />

            {/* Master-only Student Management */}
            <Route element={<RoleRoute allowedRoles={["master"]} />}>
              <Route
                path="/students/new"
                element={<StudentForm />}
              />
              <Route
                path="/students/:studentId/edit"
                element={<StudentEdit />}
              />
            </Route>

            {/* Other Management Pages */}
            <Route element={<RoleRoute allowedRoles={["master"]} />}>
              <Route
                path="/instructors"
                element={<Instructors />}
              />
            </Route>

            <Route
              path="/attendance"
              element={<Attendance />}
            />

            <Route element={<RoleRoute allowedRoles={["master"]} />}>
              <Route
                path="/promotions"
                element={<Promotions />}
              />
            </Route>

            <Route
              path="/rankings"
              element={<Rankings />}
            />
          </Route>
        </Routes>
      </PublicLayout>
    </MainLayout>
  )
}

export default AppRoutes









