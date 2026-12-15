import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { ThemeProvider } from "./context/ThemeContext";
import { Navbar } from "./components/Navbar";
import { Sidebar } from "./components/Sidebar";
import { Background } from "./components/Background";

// Pages
import { LandingPage } from "./pages/LandingPage";
import { Login } from "./pages/Login";
import { Signup } from "./pages/Signup";
import { Dashboard } from "./pages/Dashboard";
import { ResumeUpload } from "./pages/ResumeUpload";
import { CandidateProfile } from "./pages/CandidateProfile";
import { InterviewRoom } from "./pages/InterviewRoom";
import { ReportPage } from "./pages/ReportPage";
import { InterviewHistory } from "./pages/InterviewHistory";
import { AnalyticsPage } from "./pages/AnalyticsPage";
import { Settings } from "./pages/Settings";
import { AdminPanel } from "./pages/AdminPanel";

// Protected Route wrapper
const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, loading } = useAuth();
  
  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500" />
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
};

// Admin Route wrapper
const AdminRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500" />
      </div>
    );
  }

  if (!user || !user.is_admin) {
    return <Navigate to="/dashboard" replace />;
  }

  return <>{children}</>;
};

// Wrapper to lay out sidebar for protected views, and skip it for landing or login
const LayoutWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user } = useAuth();
  const location = useLocation();
  const isAuthRoute = ["/", "/login", "/signup"].includes(location.pathname);

  if (!user || isAuthRoute) {
    return <div className="flex-1 flex flex-col">{children}</div>;
  }

  return (
    <div className="flex flex-1 flex-row relative">
      <Sidebar />
      <main className="flex-1 flex flex-col h-[calc(100vh-80px)] overflow-hidden">
        {children}
      </main>
    </div>
  );
};

const AppContent: React.FC = () => {
  const { user } = useAuth();
  return (
    <>
      <Background />
      <div className="min-h-screen flex flex-col text-slate-800 dark:text-slate-100 font-sans transition-colors duration-300">
        <Navbar />
      <LayoutWrapper>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={user ? <Navigate to="/dashboard" replace /> : <LandingPage />} />
          <Route path="/login" element={user ? <Navigate to="/dashboard" replace /> : <Login />} />
          <Route path="/signup" element={user ? <Navigate to="/dashboard" replace /> : <Signup />} />

          {/* Protected Routes */}
          <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/upload-resume" element={<ProtectedRoute><ResumeUpload /></ProtectedRoute>} />
          <Route path="/profile" element={<ProtectedRoute><CandidateProfile /></ProtectedRoute>} />
          <Route path="/interview" element={<ProtectedRoute><InterviewRoom /></ProtectedRoute>} />
          <Route path="/report/:session_id" element={<ProtectedRoute><ReportPage /></ProtectedRoute>} />
          <Route path="/history" element={<ProtectedRoute><InterviewHistory /></ProtectedRoute>} />
          <Route path="/analytics" element={<ProtectedRoute><AnalyticsPage /></ProtectedRoute>} />
          <Route path="/settings" element={<ProtectedRoute><Settings /></ProtectedRoute>} />

          {/* Admin Routes */}
          <Route path="/admin" element={<AdminRoute><AdminPanel /></AdminRoute>} />

          {/* Catch-all Redirect */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </LayoutWrapper>
      </div>
    </>
  );
};

function App() {
  return (
    <Router>
      <ThemeProvider>
        <AuthProvider>
          <AppContent />
        </AuthProvider>
      </ThemeProvider>
    </Router>
  );
}

export default App;
