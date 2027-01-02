import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { authService } from '../services/authService';
import { useLearner } from '../lms/LearnerContext';
import logo from '../assets/logonew.PNG';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/dashboard', label: 'Dashboard', requireAuth: true, dynamicRoute: true },
  { to: '/students', label: 'Students', requireAuth: true, requireTeacher: true },
  { to: '/assessments', label: 'Assessments', requireAuth: true, requireTeacher: true },
  { to: '/records', label: 'Records', requireAuth: true, requireTeacher: true },
  { to: '/learn', label: 'Courses' },
  { to: '/resources', label: 'Resources' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [user, setUser] = useState(null);
  const location = useLocation();
  const navigate = useNavigate();
  const { learner, logout: learnerLogout } = useLearner();
  // Teachers and course learners have separate accounts. Someone signed in to both sees
  // their learner account in the courses area and their teacher account elsewhere.
  const showLearner = !!learner && (!user || location.pathname.startsWith('/learn'));
  const learnerName = learner ? `${learner.firstName || ''} ${learner.lastName || ''}`.trim() || learner.email : '';
  const learnerInitials = learner ? `${learner.firstName?.[0] || ''}${learner.lastName?.[0] || ''}`.toUpperCase() : '';

  const handleLearnerLogout = () => {
    setIsOpen(false);
    navigate('/learn');
    learnerLogout();
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    // Update user state when location changes
    setUser(authService.getCurrentUser());
  }, [location]);

  // Close mobile menu on route change
  useEffect(() => { setIsOpen(false); }, [location]);

  // Sidebar: lock page scroll while open, close on Esc or when the screen gets wide
  useEffect(() => {
    if (!isOpen) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => { if (e.key === 'Escape') setIsOpen(false); };
    const onResize = () => { if (window.innerWidth >= 1180) setIsOpen(false); };
    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, [isOpen]);

  const isActive = (to) =>
    to === '/' ? location.pathname === '/' : location.pathname.startsWith(to);

  const handleLogout = () => {
    authService.logout();
    window.location.href = '/';
  };

  const getDashboardRoute = () => {
    if (user?.role === 'admin' || user?.role === 'platform_admin' || user?.role === 'school_admin') return '/admin/dashboard';
    if (user?.role === 'teacher' && user?.status === 'approved') return '/teacher/dashboard';
    return '/';
  };

  const visibleNavLinks = NAV_LINKS.filter(link => {
    const isAuth = authService.isAuthenticated();
    if (link.requireAuth && !isAuth) return false;
    if (link.hideOnAuth && isAuth) return false;
    if (link.requireTeacher && !authService.isApprovedTeacher()) return false;
    return true;
  }).map(link => {
    if (link.dynamicRoute) {
      return { ...link, to: getDashboardRoute() };
    }
    return link;
  });

  return (
    <>
    <nav
      className={`sticky top-0 z-50 transition-all duration-300 ${scrolled
          ? 'bg-slate-900/95 backdrop-blur-md shadow-xl border-b border-white/5'
          : 'bg-slate-900 border-b border-transparent'
        }`}
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-3 h-16 sm:h-[72px] xl:h-20">

          {/* Brand */}
          <Link to={user ? getDashboardRoute() : "/"} className="flex items-center gap-2.5 group shrink-0 min-w-0">
            <div className="h-11 w-11 sm:h-12 sm:w-12 2xl:h-14 2xl:w-14 shrink-0 flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
              <img src={logo} alt="Honour Education Logo" className="h-full w-full object-contain scale-[1.18]" />
            </div>
            <div className="min-w-0">
              <span className="block text-white font-extrabold text-[15px] sm:text-lg 2xl:text-xl leading-tight tracking-tight whitespace-nowrap">Honour Education</span>
              <span className="block text-sky-400 text-[8px] sm:text-[9px] font-semibold uppercase tracking-[0.12em] leading-tight mt-0.5 whitespace-nowrap">Multilingual Mapping Programme</span>
            </div>
          </Link>

          {/* Desktop nav */}
          <div className="hidden min-[1180px]:flex flex-1 items-center justify-center gap-0.5 xl:gap-1 ml-6 xl:ml-10 mr-2 min-w-0">
            {visibleNavLinks.map(({ to, label }) => (
              <Link
                key={to}
                to={to}
                className={`px-2 xl:px-2.5 2xl:px-3 py-2 rounded-xl text-[13px] xl:text-sm 2xl:text-[15px] font-bold whitespace-nowrap transition-all duration-200 flex items-center gap-1.5 group ${isActive(to)
                    ? 'bg-blue-600/10 text-blue-400 border border-blue-500/20'
                    : 'text-slate-200 hover:text-white hover:bg-slate-800'
                  }`}
              >
                {label}
              </Link>
            ))}

          </div>

          {/* Right actions */}
          <div className="hidden min-[1180px]:flex items-center gap-3 shrink-0">
            {showLearner ? (
              <div className="flex items-center gap-2 pl-3 xl:pl-4 border-l border-slate-800">
                <Link to="/learn/account" title="My account" className="flex items-center gap-2.5 px-2 py-2 rounded-xl text-slate-200 hover:text-white hover:bg-slate-800 transition-colors">
                  <span aria-hidden="true" className="w-8 h-8 shrink-0 bg-blue-600 rounded-lg flex items-center justify-center text-xs font-black text-white">{learnerInitials}</span>
                  <span className="max-w-[140px] truncate text-sm font-bold">{learnerName}</span>
                </Link>
                <button type="button" onClick={handleLearnerLogout} className="px-3 py-2 rounded-xl border border-slate-700 text-sm font-bold text-slate-200 whitespace-nowrap hover:text-white hover:bg-slate-800 transition-colors">
                  Sign out
                </button>
              </div>
            ) : user ? (
              <div className="flex items-center gap-3 pl-3 xl:pl-4 border-l border-slate-800">
                {/* User Menu */}
                <div className="relative group">
                  <button className="flex items-center gap-2 xl:gap-3 px-2 xl:px-3 py-2 rounded-xl text-slate-300 hover:text-white hover:bg-slate-800 transition-all border border-transparent hover:border-slate-700">
                    <div className="w-8 h-8 xl:w-9 xl:h-9 bg-gradient-to-tr from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center text-xs xl:text-sm font-black text-white shadow-inner">
                      {user.firstName?.[0]}{user.lastName?.[0]}
                    </div>
                    <svg className="w-4 h-4 transition-transform group-hover:rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>

                  {/* Dropdown Menu */}
                  <div className="absolute right-0 mt-3 w-64 bg-white rounded-2xl shadow-2xl border border-slate-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-4 group-hover:translate-y-0 z-50">
                    <div className="py-2">
                      <div className="px-5 py-4 border-b border-slate-50 bg-slate-50/50 rounded-t-2xl">
                        <p className="text-sm font-black text-slate-900 truncate">{user.fullName}</p>
                        <p className="text-xs text-slate-500 truncate mt-0.5">{user.email}</p>
                      </div>

                      <div className="p-2">
                        <Link
                          to={getDashboardRoute()}
                          className="flex items-center gap-3 px-4 py-3 text-sm text-slate-600 font-bold hover:bg-blue-50 hover:text-blue-600 rounded-xl transition-colors group/item"
                        >
                          <div className="w-8 h-8 rounded-lg bg-blue-100/50 flex items-center justify-center text-blue-600 group-hover/item:scale-110 transition-transform">
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2-2z" />
                            </svg>
                          </div>
                          Dashboard
                        </Link>
                        <Link
                          to="/profile"
                          className="flex items-center gap-3 px-4 py-3 text-sm text-slate-600 font-bold hover:bg-indigo-50 hover:text-indigo-600 rounded-xl transition-colors group/item"
                        >
                          <div className="w-8 h-8 rounded-lg bg-indigo-100/50 flex items-center justify-center text-indigo-600 group-hover/item:scale-110 transition-transform">
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                            </svg>
                          </div>
                          My Profile
                        </Link>
                      </div>

                      <div className="border-t border-slate-50 mt-1 p-2">
                        <button
                          onClick={handleLogout}
                          className="flex items-center gap-3 w-full text-left px-4 py-3 text-sm text-rose-600 font-bold hover:bg-rose-50 rounded-xl transition-colors"
                        >
                          <div className="w-8 h-8 rounded-lg bg-rose-100/50 flex items-center justify-center text-rose-600">
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                            </svg>
                          </div>
                          Sign Out
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <Link
                  to="/login"
                  className="px-4 py-2 text-slate-300 hover:text-white text-sm font-bold transition-colors"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="px-6 py-2.5 bg-blue-600 hover:bg-blue-500 text-white text-sm font-black rounded-xl transition-all shadow-xl shadow-blue-600/20 active:scale-95"
                >
                  Get Started
                </Link>
              </div>
            )}
          </div>

          {/* Mobile / tablet hamburger */}
          <button
            className="min-[1180px]:hidden p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors shrink-0"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? (
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>

      </div>
    </nav>
      {/* Mobile / small-screen sidebar — slides over the page, doesn't move anything */}
      <div
        className={`min-[1180px]:hidden fixed inset-0 z-[60] transition-opacity duration-300 ${isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
        aria-hidden={!isOpen}
      >
        <div className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm" onClick={() => setIsOpen(false)} />
        <aside
          role="dialog"
          aria-modal="true"
          aria-label="Main menu"
          className={`absolute top-0 right-0 h-full w-[85vw] max-w-sm bg-slate-900 border-l border-slate-800 shadow-2xl flex flex-col transition-transform duration-300 ease-out ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}
        >
          <div className="flex items-center justify-between gap-3 px-5 h-16 border-b border-slate-800 shrink-0">
            <div className="flex items-center gap-2.5 min-w-0">
              <img src={logo} alt="" className="h-11 w-11 shrink-0 object-contain scale-[1.18]" />
              <div className="min-w-0">
                <span className="block text-white font-extrabold text-lg leading-tight truncate">Honour Education</span>
                <span className="block text-sky-400 text-[9px] font-semibold uppercase tracking-[0.14em] leading-tight mt-0.5 truncate">Multilingual Mapping Programme</span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors shrink-0"
              aria-label="Close menu"
            >
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          <div className="flex-1 overflow-y-auto px-4 py-5">
          <div className="grid grid-cols-1 gap-1.5">
          {visibleNavLinks.map(({ to, label }) => (
            <Link
              key={to}
              to={to}
              className={`flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-bold transition-colors ${isActive(to)
                  ? 'bg-blue-600/10 text-blue-400 border border-blue-500/20 shadow-lg shadow-blue-900/20'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800'
                }`}
            >
              {label}
            </Link>
          ))}
          </div>

          {showLearner ? (
            <div className="pt-5 border-t border-slate-800 mt-5">
              <div className="flex items-center gap-4 px-4 py-4 bg-slate-800/50 rounded-2xl">
                <div aria-hidden="true" className="w-12 h-12 shrink-0 bg-blue-600 rounded-xl flex items-center justify-center text-sm font-black text-white">{learnerInitials}</div>
                <div className="min-w-0">
                  <p className="text-sm font-black text-white truncate">{learnerName}</p>
                  <p className="text-xs text-slate-400 truncate mt-0.5">{learner.email}</p>
                </div>
              </div>
              <div className="mt-3 grid grid-cols-2 gap-3">
                <Link to="/learn/my-courses" className="flex items-center justify-center min-h-[48px] px-3 bg-slate-800 hover:bg-slate-700 rounded-2xl text-sm font-bold text-slate-200">My courses</Link>
                <Link to="/learn/account" className="flex items-center justify-center min-h-[48px] px-3 bg-slate-800 hover:bg-slate-700 rounded-2xl text-sm font-bold text-slate-200">My account</Link>
              </div>
              <button type="button" onClick={handleLearnerLogout} className="w-full mt-3 min-h-[48px] px-4 rounded-2xl border border-slate-700 text-sm font-bold text-slate-200 hover:text-white hover:bg-slate-800">
                Sign out
              </button>
            </div>
          ) : user ? (
            <div className="pt-5 border-t border-slate-800 mt-5">
              <div className="flex items-center gap-4 px-4 py-4 bg-slate-800/50 rounded-2xl mb-6">
                <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center text-sm font-black text-white">
                  {user.firstName?.[0]}{user.lastName?.[0]}
                </div>
                <div className="overflow-hidden">
                  <p className="text-sm font-black text-white truncate">{user.fullName}</p>
                  <p className="text-xs text-slate-500 truncate mt-0.5">{user.email}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <Link
                  to={getDashboardRoute()}
                  className="flex flex-col items-center gap-2 px-4 py-5 bg-slate-800 hover:bg-slate-700 rounded-2xl text-[10px] font-black uppercase tracking-widest text-slate-300 transition-all active:scale-95"
                >
                  <svg className="w-5 h-5 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2-2z" />
                  </svg>
                  Dashboard
                </Link>
                <Link
                  to="/profile"
                  className="flex flex-col items-center gap-2 px-4 py-5 bg-slate-800 hover:bg-slate-700 rounded-2xl text-[10px] font-black uppercase tracking-widest text-slate-300 transition-all active:scale-95"
                >
                  <svg className="w-5 h-5 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                  Profile
                </Link>
              </div>
              <button
                onClick={handleLogout}
                className="w-full mt-4 flex items-center justify-center gap-3 px-4 py-4 bg-rose-500/10 text-rose-500 rounded-2xl text-sm font-black transition-all active:scale-95 border border-rose-500/20"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                </svg>
                Sign Out
              </button>
            </div>
          ) : (
            <div className="pt-5 border-t border-slate-800 mt-5 space-y-3">
              <Link
                to="/login"
                className="block px-4 py-4 text-slate-300 hover:text-white hover:bg-slate-800 rounded-2xl text-sm font-black text-center border border-slate-800"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="block w-full text-center px-4 py-4 bg-blue-600 hover:bg-blue-500 text-white text-sm font-black rounded-2xl transition-all shadow-xl shadow-blue-600/10"
              >
                Get Started
              </Link>
            </div>
          )}
          </div>
        </aside>
      </div>
    </>
  );
}