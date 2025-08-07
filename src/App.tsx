import React, { useState } from 'react';
import Navigation from './components/Navigation';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import PortfolioPage from './pages/PortfolioPage';
import ProjectDetailPage from './pages/ProjectDetailPage';
import ContactPage from './pages/ContactPage';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedProject, setSelectedProject] = useState<string | null>(null);

  const handlePageChange = (page: string) => {
    setCurrentPage(page);
    setSelectedProject(null);
  };

  const handleProjectSelect = (projectId: string) => {
    setSelectedProject(projectId);
    setCurrentPage('project-detail');
  };

  const handleBackToPortfolio = () => {
    setCurrentPage('portfolio');
    setSelectedProject(null);
  };

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage onPageChange={handlePageChange} onProjectSelect={handleProjectSelect} />;
      case 'about':
        return <AboutPage />;
      case 'portfolio':
        return <PortfolioPage onProjectSelect={handleProjectSelect} />;
      case 'project-detail':
        return selectedProject ? (
          <ProjectDetailPage 
            projectId={selectedProject} 
            onBack={handleBackToPortfolio}
          />
        ) : (
          <HomePage onPageChange={handlePageChange} />
        );
      case 'contact':
        return <ContactPage />;
      default:
        return <HomePage onPageChange={handlePageChange} />;
    }
  };

  return (
    <div className="min-h-screen bg-black">
      <Navigation currentPage={currentPage} onPageChange={handlePageChange} />
      <main>
        {renderCurrentPage()}
      </main>
    </div>
  );
}

export default App;