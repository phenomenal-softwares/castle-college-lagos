import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { AnimatePresence } from "motion/react";
import { ToastContainer } from "react-toastify";
import ScrollToTop from "../components/ScrollToTop/ScrollToTop";
import SiteHeader from "../components/SiteHeader/SiteHeader";
import SiteFooter from "../components/SiteFooter/SiteFooter";
import HomePage from "../pages/HomePage/HomePage";
import AboutPage from "../pages/AboutPage/AboutPage";
import AcademicsPage from "../pages/AcademicsPage/AcademicsPage";
import AdmissionsPage from "../pages/AdmissionsPage/AdmissionsPage";
import NewsPage from "../pages/NewsPage/NewsPage";
import NewsDetailPage from "../pages/NewsPage/NewsDetailPage";
import OurCampusPage from "../pages/OurCampusPage/OurCampusPage";
import ContactPage from "../pages/ContactPage/ContactPage";
import PortalAccessPage from "../pages/PortalAccessPage/PortalAccessPage";
import StudentDashboardPage from "../pages/StudentDashboardPage/StudentDashboardPage";
import TeacherDashboardPage from "../pages/TeacherDashboardPage/TeacherDashboardPage";
import ParentDashboardPage from "../pages/ParentDashboardPage/ParentDashboardPage";
import NotFoundPage from "../pages/NotFoundPage/NotFoundPage";
import styles from "./AppRouter.module.css";
import "../styles/site.css";

function AppRouter() {
  return (
    <BrowserRouter>
      <div className={`${styles.appRouter} site-shell`}>
        <ScrollToTop />
        <SiteHeader />
        <main className="site-main">
          <AnimatePresence mode="wait">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/academics" element={<AcademicsPage />} />
              <Route path="/admissions" element={<AdmissionsPage />} />
              <Route path="/campus" element={<OurCampusPage />} />
              <Route
                path="/facilities"
                element={<Navigate to="/campus" replace />}
              />
              <Route path="/news" element={<NewsPage />} />
              <Route path="/news/" element={<NewsPage />} />
              <Route path="/news/:id" element={<NewsDetailPage />} />
              <Route
                path="/gallery"
                element={<Navigate to="/campus" replace />}
              />
              <Route path="/contact" element={<ContactPage />} />
              <Route
                path="/portal"
                element={<Navigate to="/portal/student" replace />}
              />
              <Route
                path="/portal/student"
                element={
                  <PortalAccessPage role="student" title="Student Portal" />
                }
              />
              <Route
                path="/portal/teacher"
                element={<TeacherDashboardPage />}
              />
              <Route path="/portal/parent" element={<ParentDashboardPage />} />
              <Route
                path="/portal/student/dashboard"
                element={<StudentDashboardPage />}
              />
              <Route
                path="/portal/teacher/dashboard"
                element={<TeacherDashboardPage />}
              />
              <Route
                path="/portal/parent/dashboard"
                element={<ParentDashboardPage />}
              />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </AnimatePresence>
        </main>
        <SiteFooter />
      </div>
      <ToastContainer
        position="top-center"
        style={{ top: "15vh" }}
        autoClose={4000}
        newestOnTop
        closeOnClick
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
        toastClassName="castle-toast"
        progressClassName="castle-toast-progress"
      />
    </BrowserRouter>
  );
}

export default AppRouter;
