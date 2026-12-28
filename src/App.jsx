import { Toaster } from "@/components/ui/toaster"
import { QueryClientProvider } from '@tanstack/react-query'
import { queryClientInstance } from '@/lib/query-client'
import { HashRouter as Router, Route, Routes } from 'react-router-dom';
import PageNotFound from './lib/PageNotFound';
import { AuthProvider, useAuth } from '@/lib/AuthContext';
import UserNotRegisteredError from '@/components/UserNotRegisteredError';
import ScrollToTop from './components/ScrollToTop';
import { ThemeProvider } from '@/lib/ThemeContext';

import AppLayout from '@/components/AppLayout';
import Home from '@/pages/Home';
import Learn from '@/pages/Learn';
import StitchLibrary from '@/pages/StitchLibrary';
import StitchDetail from '@/pages/StitchDetail';
import Projects from '@/pages/Projects';
import Progress from '@/pages/Progress';
import Photos from '@/pages/Photos';
import SharePage from '@/pages/SharePage';
import Help from '@/pages/Help';
import Settings from '@/pages/Settings';

const AuthenticatedApp = () => {
  const { isLoadingAuth, isLoadingPublicSettings, authError } = useAuth();

  if (isLoadingPublicSettings || isLoadingAuth) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-muted">
        <div className="flex flex-col items-center gap-3">
          <span className="text-4xl">🧶</span>
          <div className="w-8 h-8 border-4 border-amber-200 dark:border-amber-900 border-t-amber-600 rounded-full animate-spin"></div>
        </div>
      </div>
    );
  }

  if (authError) {
    if (authError.type === 'user_not_registered') {
      return <UserNotRegisteredError />;
    }
  }

  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/aprende" element={<Learn />} />
        <Route path="/biblioteca" element={<StitchLibrary />} />
        <Route path="/punto/:id" element={<StitchDetail />} />
        <Route path="/proyectos" element={<Projects />} />
        <Route path="/progreso" element={<Progress />} />
        <Route path="/fotos" element={<Photos />} />
        <Route path="/compartir" element={<SharePage />} />
        <Route path="/ayuda" element={<Help />} />
        <Route path="/ajustes" element={<Settings />} />
      </Route>
      <Route path="*" element={<PageNotFound />} />
    </Routes>
  );
};

function App() {
  return (
    <AuthProvider>
      <ThemeProvider>
      <QueryClientProvider client={queryClientInstance}>
        <Router>
          <ScrollToTop />
          <AuthenticatedApp />
        </Router>
        <Toaster />
      </QueryClientProvider>
      </ThemeProvider>
    </AuthProvider>
  )
}

export default App