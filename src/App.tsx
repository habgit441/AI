import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features';
import Dashboard from './components/Dashboard';
import AuthModal from './components/AuthModal';
import StoryGenerator from './components/StoryGenerator';
import SceneBuilder from './components/SceneBuilder';
import Templates from './components/Templates';
import Footer from './components/Footer';
import Testimonies from './components/Testimonies';
import Learn from './components/Learn';
import Message from './components/Message';

export type Page = 'home' | 'dashboard' | 'story-generator' | 'scene-builder' | 'templates' | 'profile';

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [user, setUser] = useState({
    name: 'Alex Johnson',
    email: 'alex@example.com',
    avatar: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
    followers: 1247,
    following: 389,
    projects: 23
  });

  const handleAuthSuccess = () => {
    setIsAuthenticated(true);
    setShowAuthModal(false);
    setCurrentPage('dashboard');
  };

  const handleNavigation = (page: Page) => {
    if (page !== 'home' && !isAuthenticated) {
      setShowAuthModal(true);
    } else {
      setCurrentPage(page);
    }
  };

  const handleSignOut = () => {
    setIsAuthenticated(false);
    setCurrentPage('home');
  };

  const renderContent = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard onNavigate={handleNavigation} user={user} />;
      case 'story-generator':
        return <StoryGenerator onNavigate={handleNavigation} />;
      case 'scene-builder':
        return <SceneBuilder onNavigate={handleNavigation} />;
      case 'templates':
        return <Templates onNavigate={handleNavigation} />;
      
        default:
        return (
          <>
            <section id="home">
              <Hero onGetStarted={() => handleNavigation('dashboard')} />
            </section>

            <section id="about">
              <Features />
             </section>

            <section id="features">
              <Learn />
            </section>

            <section id="contact">
              <Testimonies />
            </section>
            <section id='Message'>
                        <Message />
            </section>
          </>
        );
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Header 
        currentPage={currentPage}
        onNavigate={handleNavigation}
        isAuthenticated={isAuthenticated}
        onSignOut={handleSignOut}
        user={user}
      />
      
      <main className="pt-16">
        {renderContent()}
      </main>

      {currentPage === 'home' && (
        <>

          <Footer />
        </>
      )}
      
      {showAuthModal && (
        <AuthModal 
          onClose={() => setShowAuthModal(false)}
          onAuthSuccess={handleAuthSuccess}
        />
      )}
    </div>
  );
}

export default App;