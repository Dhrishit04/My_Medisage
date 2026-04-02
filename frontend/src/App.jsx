import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import ProjectList from './pages/ProjectList';
import ProjectDetail from './pages/ProjectDetail';

function App() {
  return (
    <BrowserRouter>
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: '#FFFFFF',
            color: '#1A1D20',
            border: '1px solid rgba(0,0,0,0.06)',
            borderRadius: '9999px',
            padding: '12px 24px',
            boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
            fontWeight: '600',
            fontFamily: "'Outfit', sans-serif",
            letterSpacing: '0.01em'
          },
          success: {
            iconTheme: { primary: '#000000', secondary: '#FFFFFF' },
          },
          error: {
            iconTheme: { primary: '#D93025', secondary: '#FFFFFF' },
          },
          duration: 3000,
        }}
      />
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="projects" element={<ProjectList />} />
          <Route path="projects/:id" element={<ProjectDetail />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
