import React, { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Compass } from 'lucide-react';

// Layouts (Static)
import { PublicLayout } from '../layouts/PublicLayout';
import { AdminLayout } from '../layouts/AdminLayout';
import { AdminProtectedRoute } from './AdminProtectedRoute';

// Lazy Loaded Public Pages
const HomePage = lazy(() => import('../pages/public/HomePage').then((m) => ({ default: m.HomePage })));
const ProjectsPage = lazy(() => import('../pages/public/ProjectsPage').then((m) => ({ default: m.ProjectsPage })));
const ProjectDetailPage = lazy(() => import('../pages/public/ProjectDetailPage').then((m) => ({ default: m.ProjectDetailPage })));
const AboutPage = lazy(() => import('../pages/public/AboutPage').then((m) => ({ default: m.AboutPage })));
const ExperiencePage = lazy(() => import('../pages/public/ExperiencePage').then((m) => ({ default: m.ExperiencePage })));
const SkillsPage = lazy(() => import('../pages/public/SkillsPage').then((m) => ({ default: m.SkillsPage })));
const PortfolioPdfPage = lazy(() => import('../pages/public/PortfolioPdfPage').then((m) => ({ default: m.PortfolioPdfPage })));
const ResumePage = lazy(() => import('../pages/public/ResumePage').then((m) => ({ default: m.ResumePage })));
const ContactPage = lazy(() => import('../pages/public/ContactPage').then((m) => ({ default: m.ContactPage })));

// Lazy Loaded Admin CMS Pages
const AdminLoginPage = lazy(() => import('../pages/admin/AdminLoginPage').then((m) => ({ default: m.AdminLoginPage })));
const AdminDashboard = lazy(() => import('../pages/admin/AdminDashboard').then((m) => ({ default: m.AdminDashboard })));
const AdminHomeContent = lazy(() => import('../pages/admin/AdminHomeContent').then((m) => ({ default: m.AdminHomeContent })));
const AdminProjects = lazy(() => import('../pages/admin/AdminProjects').then((m) => ({ default: m.AdminProjects })));
const AdminExperience = lazy(() => import('../pages/admin/AdminExperience').then((m) => ({ default: m.AdminExperience })));
const AdminSkills = lazy(() => import('../pages/admin/AdminSkills').then((m) => ({ default: m.AdminSkills })));
const AdminPortfolioPdf = lazy(() => import('../pages/admin/AdminPortfolioPdf').then((m) => ({ default: m.AdminPortfolioPdf })));
const AdminResume = lazy(() => import('../pages/admin/AdminResume').then((m) => ({ default: m.AdminResume })));
const AdminInquiries = lazy(() => import('../pages/admin/AdminInquiries').then((m) => ({ default: m.AdminInquiries })));
const AdminMediaLibrary = lazy(() => import('../pages/admin/AdminMediaLibrary').then((m) => ({ default: m.AdminMediaLibrary })));
const AdminSeo = lazy(() => import('../pages/admin/AdminSeo').then((m) => ({ default: m.AdminSeo })));
const AdminThemeSettings = lazy(() => import('../pages/admin/AdminThemeSettings').then((m) => ({ default: m.AdminThemeSettings })));
const AdminSettings = lazy(() => import('../pages/admin/AdminSettings').then((m) => ({ default: m.AdminSettings })));
const AdminUserManagement = lazy(() => import('../pages/admin/AdminUserManagement').then((m) => ({ default: m.AdminUserManagement })));
const AdminAbout = lazy(() => import('../pages/admin/AdminAbout').then((m) => ({ default: m.AdminAbout })));
const AdminContact = lazy(() => import('../pages/admin/AdminContact').then((m) => ({ default: m.AdminContact })));

// Fallback Page
const NotFoundPage = lazy(() => import('../pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage })));

// Architectural Loading Spinner
const PageLoader = () => (
  <div className="py-32 flex flex-col items-center justify-center space-y-4">
    <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 animate-spin">
      <Compass className="w-6 h-6" />
    </div>
    <p className="text-xs font-mono text-neutral-400 uppercase tracking-widest">Loading Architectural Module...</p>
  </div>
);

export const AppRouter = () => {
  return (
    <BrowserRouter>
      <Suspense fallback={<PageLoader />}>
        <Routes>
          {/* Public Website Branch */}
          <Route path="/" element={<PublicLayout />}>
            <Route index element={<HomePage />} />
            <Route path="projects" element={<ProjectsPage />} />
            <Route path="projects/:id" element={<ProjectDetailPage />} />
            <Route path="about" element={<AboutPage />} />
            <Route path="experience" element={<ExperiencePage />} />
            <Route path="skills" element={<SkillsPage />} />
            <Route path="portfolio-pdf" element={<PortfolioPdfPage />} />
            <Route path="resume" element={<ResumePage />} />
            <Route path="contact" element={<ContactPage />} />
          </Route>

          {/* Admin Login Route (Public within Admin domain) */}
          <Route path="/admin/login" element={<AdminLoginPage />} />

          {/* Protected Admin CMS Branch */}
          <Route
            path="/admin"
            element={
              <AdminProtectedRoute>
                <AdminLayout />
              </AdminProtectedRoute>
            }
          >
            {/* Redirect /admin to /admin/dashboard */}
            <Route index element={<Navigate to="/admin/dashboard" replace />} />
            <Route path="dashboard" element={<AdminDashboard />} />
            <Route path="about" element={<AdminAbout />} />
            <Route path="home-content" element={<AdminHomeContent />} />
            <Route path="projects" element={<AdminProjects />} />
            <Route path="experience" element={<AdminExperience />} />
            <Route path="skills" element={<AdminSkills />} />
            <Route path="portfolio-pdf" element={<AdminPortfolioPdf />} />
            <Route path="resume" element={<AdminResume />} />
            <Route path="inquiries" element={<AdminInquiries />} />
            <Route path="media" element={<AdminMediaLibrary />} />
            <Route path="seo" element={<AdminSeo />} />
            <Route path="theme" element={<AdminThemeSettings />} />
            <Route path="settings" element={<AdminSettings />} />
            <Route path="users" element={<AdminUserManagement />} />
            <Route path="contact" element={<AdminContact />} />
          </Route>

          {/* 404 Route */}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
};
