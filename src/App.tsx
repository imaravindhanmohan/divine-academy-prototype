import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useEffect } from 'react';
import { AuthProvider } from '@/contexts/AuthContext';
import { initAllData } from '@/services';

import { PublicLayout } from '@/layouts/PublicLayout';
import { DashboardLayout } from '@/layouts/DashboardLayout';
import { HomePage } from '@/public-site/HomePage';
import { AboutPage } from '@/public-site/AboutPage';
import { ProgramsPage } from '@/public-site/ProgramsPage';
import { BranchesPage } from '@/public-site/BranchesPage';
import { GalleryPage } from '@/public-site/GalleryPage';
import { ContactPage } from '@/public-site/ContactPage';
import { LoginPage } from '@/pages/LoginPage';
import { DashboardOverview } from '@/dashboard/DashboardOverview';
import { StudentManagement } from '@/students/StudentManagement';
import { AttendanceManagement } from '@/attendance/AttendanceManagement';
import { ScoreManagement } from '@/dashboard/ScoreManagement';
import { BeltSystem } from '@/dashboard/BeltSystem';
import { InstructorManagement } from '@/dashboard/InstructorManagement';
import { BranchManagement } from '@/dashboard/BranchManagement';
import { ReportsPage } from '@/dashboard/ReportsPage';
import { CertificateManagement } from '@/dashboard/CertificateManagement';
import { GalleryManagement } from '@/dashboard/GalleryManagement';
import { CMSManagement } from '@/dashboard/CMSManagement';
import { StudentPortalHome, StudentProfile, StudentAttendance, StudentScores, StudentCertificates } from '@/dashboard/StudentPortal';

function App() {
  useEffect(() => { initAllData(); }, []);

  return (
    <AuthProvider>
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <Routes>
          <Route element={<PublicLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/programs" element={<ProgramsPage />} />
            <Route path="/branches" element={<BranchesPage />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/contact" element={<ContactPage />} />
          </Route>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/dashboard" element={<DashboardLayout />}>
            <Route index element={<DashboardOverview />} />
            <Route path="students" element={<StudentManagement />} />
            <Route path="attendance" element={<AttendanceManagement />} />
            <Route path="scores" element={<ScoreManagement />} />
            <Route path="belts" element={<BeltSystem />} />
            <Route path="instructors" element={<InstructorManagement />} />
            <Route path="branches" element={<BranchManagement />} />
            <Route path="reports" element={<ReportsPage />} />
            <Route path="certificates" element={<CertificateManagement />} />
            <Route path="gallery" element={<GalleryManagement />} />
            <Route path="cms" element={<CMSManagement />} />
            <Route path="profile" element={<StudentProfile />} />
            <Route path="my-attendance" element={<StudentAttendance />} />
            <Route path="my-scores" element={<StudentScores />} />
            <Route path="my-certificates" element={<StudentCertificates />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
