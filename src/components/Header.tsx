import React from "react";
import { Menu, User, LogOut, X, Bell, Settings, Shield } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import logo from "/images/logo.png";
import type { Page } from "../App";

interface HeaderProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
  isAuthenticated: boolean;
  onSignOut: () => void;
  user: {
    name: string;
    avatar: string;
  };
}

const Header: React.FC<HeaderProps> = ({
  currentPage,
  onNavigate,
  isAuthenticated,
  onSignOut,
  user,
}) => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = React.useState(false);
  const [isScrolled, setIsScrolled] = React.useState(false);

  const landingNav = [
    { id: "home" as Page, label: "Home" },
    { id: "about" as Page, label: "About" },
    { id: "features" as Page, label: "Features" },
    { id: "contact" as Page, label: "Contact" },
  ];

  const dashboardNav = [
      { id: "Home" as Page, label: "Home" },
    { id: "story-generator" as Page, label: "Story Generator" },
      { id: "dashboard" as Page, label: "Dashboard" },
  ];

  React.useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const headerClass = isAuthenticated
    ? "fixed top-0 left-0 right-0 z-50 bg-slate-950 border-b border-slate-800"
    : `fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        isScrolled
          ? "bg-slate-950/90 border-b border-slate-800 backdrop-blur-md"
          : "bg-transparent"
      }`;

  return (
    <header className={headerClass}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div
            className="flex items-center cursor-pointer"
            onClick={() => onNavigate("home")}
          > <span className="text-xl font-bold bg-gradient-to-r from-purple-400 to-orange-400 bg-clip-text text-transparent">
                Choliks
              </span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {!isAuthenticated
              ? landingNav.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => {
                      const el = document.getElementById(item.id);
                      if (el) el.scrollIntoView({ behavior: "smooth" });
                    }}
                    className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                      currentPage === item.id
                        ? "text-purple-400 bg-purple-500/20"
                        : "text-slate-300 hover:text-purple-400 hover:bg-slate-800/50"
                    }`}
                  >
                    {item.label}
                  </button>
                ))
              : dashboardNav.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => onNavigate(item.id)}
                    className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                      currentPage === item.id
                        ? "text-purple-400 bg-purple-500/20"
                        : "text-slate-300 hover:text-purple-400 hover:bg-slate-800/50"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}

            {/* Dashboard Actions */}
            {isAuthenticated ? (
              <div className="flex items-center space-x-3">
                <button className="p-2 rounded-md hover:bg-slate-800/50">
                  <Bell className="h-5 w-5 text-slate-200" />
                </button>
                <button className="p-2 rounded-md hover:bg-slate-800/50">
                  <Settings className="h-5 w-5 text-slate-200" />
                </button>
                {/* Profile Dropdown */}
                <div className="relative">
                  <button
                    onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                    className="flex items-center space-x-2 p-1 rounded-full hover:bg-slate-800/20 transition"
                  >
                    <img
                      src={user.avatar}
                      alt={user.name}
                      className="w-9 h-9 rounded-full object-cover"
                    />
                  </button>
                  <AnimatePresence>
                    {isUserMenuOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: -5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -5 }}
                        transition={{ duration: 0.2 }}
                        className="absolute right-0 mt-2 w-56 bg-slate-800 rounded-lg shadow-lg border border-slate-700 py-2"
                      >
                        <button
                          onClick={() => {
                            onNavigate("profile");
                            setIsUserMenuOpen(false);
                          }}
                          className="flex items-center space-x-2 w-full px-4 py-2 text-sm text-slate-300 hover:bg-slate-700"
                        >
                          <User className="h-4 w-4" />
                          <span>Profile</span>
                        </button>
                        <button
                          onClick={() => {
                            window.open("/policy", "_blank");
                            setIsUserMenuOpen(false);
                          }}
                          className="flex items-center space-x-2 w-full px-4 py-2 text-sm text-slate-300 hover:bg-slate-700"
                        >
                          <Shield className="h-4 w-4" />
                          <span>Policy & Privacy</span>
                        </button>
                        <button
                          onClick={() => {
                            onSignOut();
                            setIsUserMenuOpen(false);
                          }}
                          className="flex items-center space-x-2 w-full px-4 py-2 text-sm text-red-400 hover:bg-red-600/10"
                        >
                          <LogOut className="h-4 w-4" />
                          <span>Logout</span>
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            ) : (
              <button
                onClick={() => onNavigate("dashboard")}
                className="bg-gradient-to-r from-purple-600 to-orange-500 hover:from-purple-500 hover:to-orange-400 text-white px-6 py-2 rounded-lg font-medium transition-all transform hover:scale-105"
              >
                Get Started
              </button>
            )}
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-slate-800/50 transition"
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.3 }}
              className="md:hidden fixed inset-y-0 right-0 w-72 bg-slate-900 border-l border-slate-800 shadow-lg z-50"
            >
              <div className="p-4">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center space-x-2">
                    <img src={logo} alt="logo" className="h-10" />
                    <span className="font-bold text-slate-200">Choliks</span>
                  </div>
                  <button onClick={() => setIsMenuOpen(false)} className="p-2">
                    <X className="h-6 w-6 text-slate-200" />
                  </button>
                </div>

                <nav className="space-y-3">
                  {!isAuthenticated
                    ? landingNav.map((item) => (
                        <button
                          key={item.id}
                          onClick={() => {
                            onNavigate(item.id);
                            setIsMenuOpen(false);
                          }}
                          className="block w-full text-left px-3 py-2 rounded-md text-base font-medium text-slate-300 hover:text-purple-400 hover:bg-slate-800/50"
                        >
                          {item.label}
                        </button>
                      ))
                    : (
                      <>
                        {dashboardNav.map((item) => (
                          <button
                            key={item.id}
                            onClick={() => {
                              onNavigate(item.id);
                              setIsMenuOpen(false);
                            }}
                            className="block w-full text-left px-3 py-2 rounded-md text-base font-medium text-slate-300 hover:text-purple-400 hover:bg-slate-800/50"
                          >
                            {item.label}
                          </button>
                        ))}
                        <div className="mt-4 border-t border-slate-800 pt-4">
                          <button className="flex items-center space-x-3 w-full px-3 py-2 text-slate-300 hover:bg-slate-800 rounded-md">
                            <Bell className="h-5 w-5" />
                            <span>Notifications</span>
                          </button>
                          <button className="flex items-center space-x-3 w-full px-3 py-2 text-slate-300 hover:bg-slate-800 rounded-md">
                            <Settings className="h-5 w-5" />
                            <span>Settings</span>
                          </button>
                          <button
                            onClick={() => {
                              onSignOut();
                              setIsMenuOpen(false);
                            }}
                            className="flex items-center space-x-3 w-full px-3 py-2 text-red-400 hover:bg-red-600/10 rounded-md"
                          >
                            <LogOut className="h-5 w-5" />
                            <span>Logout</span>
                          </button>
                        </div>
                      </>
                    )}
                </nav>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
};

export default Header;
