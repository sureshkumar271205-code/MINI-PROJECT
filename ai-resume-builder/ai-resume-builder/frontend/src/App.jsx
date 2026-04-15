import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Login from './components/Login';
import Signup from './components/Signup';
import ResumeArchitect from './components/ResumeArchitect';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
  return (
    <Router>
      <AuthProvider>
        <div className="min-h-screen text-zinc-50 selection:bg-rose-500/30" style={{ backgroundColor: 'var(--bg-color)' }}>
          <Navbar />
          <main>
            <Routes>
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
              <Route
                path="/"
                element={
                  <ProtectedRoute>
                    <ResumeArchitect />
                  </ProtectedRoute>
                }
              />
            </Routes>
          </main>
          <footer className="text-center mt-16 pb-8 text-zinc-500 text-sm">
            <p>&copy; 2026 AI Resume Builder. Secure auth-protected processing.</p>
          </footer>
        </div>
      </AuthProvider>
    </Router>
  );
}

export default App;
