import { BrowserRouter as Router, Routes, Route, Link, Navigate, Outlet, useLocation } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AnimatePresence } from 'framer-motion';
import { TrendingDown, LayoutDashboard, Activity, LogOut, User } from 'lucide-react';
import Home from './pages/Home';
import Status from './pages/Status';
import Login from './pages/Login';
import { Button } from './components/UIComponents';

const PrivateRoutes = () => {
  const user = localStorage.getItem('priceDropUser');
  return user ? <Outlet /> : <Navigate to="/login" replace />;
};

const Navbar = () => {
  const user = JSON.parse(localStorage.getItem('priceDropUser') || 'null');
  const location = useLocation();

  if (location.pathname === '/login') return null;

  const handleLogout = () => {
    localStorage.removeItem('priceDropUser');
    window.location.href = '/login';
  };

  const NavLink = ({ to, icon: Icon, children }) => {
    const isActive = location.pathname === to;
    return (
      <Link
        to={to}
        className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all duration-300 ${isActive
            ? 'bg-primary/20 text-primary border border-primary/20'
            : 'text-gray-400 hover:text-white hover:bg-white/5'
          }`}
      >
        <Icon className="w-4 h-4" />
        <span className="font-medium">{children}</span>
      </Link>
    );
  };

  return (
    <nav className="fixed top-0 w-full z-50 border-b border-white/5 bg-background/80 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="p-2 bg-gradient-to-br from-primary to-accent rounded-lg group-hover:scale-105 transition-transform duration-300">
                <TrendingDown className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
                PriceDrop
              </span>
            </Link>
          </div>

          <div className="flex items-center space-x-2">
            {user ? (
              <>
                <NavLink to="/" icon={LayoutDashboard}>Track</NavLink>
                <NavLink to="/status" icon={Activity}>Status</NavLink>
                <div className="h-6 w-px bg-white/10 mx-2"></div>
                <div className="flex items-center gap-2 mr-4 text-sm text-gray-400 hidden sm:flex">
                  <User className="w-4 h-4" />
                  <span>{user.name}</span>
                </div>
                <Button variant="ghost" size="sm" onClick={handleLogout} className="p-2 text-danger hover:bg-danger/10 hover:text-danger">
                  <LogOut className="w-5 h-5" />
                </Button>
              </>
            ) : (
              <Link to="/login">
                <Button variant="primary" className="py-2 px-4">Login</Button>
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

const AnimatedRoutes = () => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/login" element={<Login />} />

        <Route element={<PrivateRoutes />}>
          <Route path="/" element={<Home />} />
          <Route path="/status" element={<Status />} />
        </Route>
      </Routes>
    </AnimatePresence>
  );
};

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-background text-text-primary font-sans selection:bg-primary/30">
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: '#1e293b',
              color: '#fff',
              border: '1px solid rgba(255,255,255,0.1)',
            },
            success: {
              iconTheme: {
                primary: '#10b981',
                secondary: '#fff',
              },
            },
            error: {
              iconTheme: {
                primary: '#ef4444',
                secondary: '#fff',
              },
            },
          }}
        />

        <Navbar />

        <main className="pt-20 pb-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedRoutes />
        </main>
      </div>
    </Router>
  );
}

export default App;
