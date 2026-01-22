import { Link, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import appLogo from '../assets/app-logo.svg';

interface UserProfile {
  name?: string;
  email?: string;
}

const Navigation = () => {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    // Check if user is logged in
    const token = localStorage.getItem('token');
    if (token) {
      setIsAuthenticated(true);
      // Try to get user info from localStorage
      const userInfo = localStorage.getItem('user');
      if (userInfo) {
        try {
          setUser(JSON.parse(userInfo));
        } catch (e) {
          // If parsing fails, set default user
          setUser({ name: 'User', email: 'user@example.com' });
        }
      } else {
        // Default user if token exists but no user info
        setUser({ name: 'User', email: 'user@example.com' });
      }
    } else {
      setIsAuthenticated(false);
      setUser(null);
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    setIsAuthenticated(false);
    setShowDropdown(false);
    navigate('/login');
  };

  const handleChangePassword = () => {
    setShowDropdown(false);
    // Navigate to change password page (you can create this page later)
    navigate('/change-password');
  };

  // Don't render navigation if user is not authenticated
  if (!isAuthenticated) {
    return null;
  }

  return (
    <nav className="p-4 bg-white border-b border-gray-200 mb-8 shadow-sm">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo and Navigation Links */}
        <div className="flex items-center gap-8">
          <Link to="/" className="flex items-center gap-2">
            <img 
              src={appLogo} 
              alt="App Logo" 
              className="h-10 w-10"
              onError={(e) => {
                // Fallback if image doesn't load
                e.currentTarget.style.display = 'none';
              }}
            />
          </Link>
          
          <ul className="list-none flex gap-4 m-0 p-0">
            <li>
              <Link to="/" className="no-underline text-gray-800 px-4 py-2 rounded transition-colors hover:bg-gray-100">
                Home
              </Link>
            </li>
            <li>
              <Link to="/about" className="no-underline text-gray-800 px-4 py-2 rounded transition-colors hover:bg-gray-100">
                About
              </Link>
            </li>
            <li>
              <Link to="/contact" className="no-underline text-gray-800 px-4 py-2 rounded transition-colors hover:bg-gray-100">
                Contact
              </Link>
            </li>
            <li>
              <Link to="/todo" className="no-underline text-gray-800 px-4 py-2 rounded transition-colors hover:bg-gray-100">
                ToDo List
              </Link>
            </li>
          </ul>
        </div>

        {/* User Profile Section */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-medium text-gray-800">{user?.name || 'User'}</p>
              <p className="text-xs text-gray-500">{user?.email || 'user@example.com'}</p>
            </div>
            <div className="relative">
              <button 
                onClick={() => setShowDropdown(!showDropdown)}
                className="flex items-center justify-center w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full text-white font-semibold text-sm hover:ring-2 hover:ring-blue-300 transition-all focus:outline-none focus:ring-2 focus:ring-blue-500"
                aria-label="User menu"
              >
                {user?.name ? user.name.charAt(0).toUpperCase() : 'U'}
              </button>
              
              {/* Dropdown Menu */}
              {showDropdown && (
                <>
                  <div 
                    className="fixed inset-0 z-40" 
                    onClick={() => setShowDropdown(false)}
                  />
                  <div className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-xl border border-gray-200 z-50">
                    <div className="p-4 border-b border-gray-200">
                      <p className="text-sm font-medium text-gray-800">{user?.name || 'User'}</p>
                      <p className="text-xs text-gray-500 truncate">{user?.email || 'user@example.com'}</p>
                    </div>
                    <div className="p-2">
                      <button
                        onClick={handleChangePassword}
                        className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded transition-colors flex items-center gap-2"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
                        </svg>
                        Change Password
                      </button>
                      <button
                        onClick={handleLogout}
                        className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 rounded transition-colors flex items-center gap-2 mt-1"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                        </svg>
                        Logout
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
