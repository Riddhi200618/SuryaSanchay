import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';

// Layout
import { MainLayout } from './layout/MainLayout';

// Pages
import { Login } from './pages/Login';
import { Dashboard } from './pages/Dashboard';
import { Solar } from './pages/Solar';
import { Pumping } from './pages/Pumping';
import { Grid } from './pages/Grid';
import { Reports } from './pages/Reports';
import { About } from './pages/About';

function App() {
  const { currentUser } = useAuth();

  return (
    <Router>
      <Routes>
        {/* Public Route */}
        <Route path="/login" element={currentUser ? <Navigate to="/" replace /> : <Login />} />

        {/* Protected Routes */}
        <Route path="/*" element={
          currentUser ? (
            <MainLayout>
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/solar" element={<Solar />} />
                <Route path="/pumping" element={<Pumping />} />
                <Route path="/grid" element={<Grid />} />
                <Route path="/reports" element={<Reports />} />
                <Route path="/about" element={<About />} />

                {/* Fallback */}
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </MainLayout>
          ) : (
            <Navigate to="/login" replace />
          )
        } />
      </Routes>
    </Router>
  );
}

export default App;
