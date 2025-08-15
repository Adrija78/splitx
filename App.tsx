import { useState, useEffect } from 'react';
import { Navigation } from './components/Navigation';
import { LandingPage } from './components/LandingPage';
import { Dashboard } from './components/Dashboard';
import { GroupManagement } from './components/GroupManagement';
import { AddExpenseModal } from './components/AddExpenseModal';
import { Settings } from './components/Settings';
import { Toaster } from './components/ui/sonner';
import { toast } from 'sonner@2.0.3';

export default function App() {
  const [currentView, setCurrentView] = useState('landing');
  const [isDark, setIsDark] = useState(false);
  const [isAddExpenseOpen, setIsAddExpenseOpen] = useState(false);

  // Initialize dark mode from localStorage
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme === 'dark' || (!savedTheme && systemDark)) {
      setIsDark(true);
      document.documentElement.classList.add('dark');
    }
  }, []);

  const toggleDarkMode = () => {
    const newDarkMode = !isDark;
    setIsDark(newDarkMode);
    
    if (newDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };

  const handleGetStarted = () => {
    setCurrentView('dashboard');
    toast.success('Welcome to SplitX! 🎉', {
      description: 'Start by creating a group or adding an expense.',
    });
  };

  const handleViewChange = (view: string) => {
    setCurrentView(view);
  };

  const handleAddExpense = () => {
    setIsAddExpenseOpen(true);
  };

  const handleExpenseSubmit = (expense: any) => {
    console.log('New expense:', expense);
    toast.success('Expense added successfully! 💰', {
      description: `₹${expense.amount} has been split among ${expense.members.length} members.`,
    });
  };

  const handleCreateGroup = () => {
    setCurrentView('groups');
  };

  const renderCurrentView = () => {
    switch (currentView) {
      case 'landing':
        return <LandingPage onGetStarted={handleGetStarted} />;
      
      case 'dashboard':
        return (
          <Dashboard 
            onAddExpense={handleAddExpense}
            onCreateGroup={handleCreateGroup}
          />
        );
      
      case 'groups':
        return (
          <GroupManagement onBack={() => setCurrentView('dashboard')} />
        );
      
      case 'settings':
        return (
          <Settings 
            onBack={() => setCurrentView('dashboard')}
            isDark={isDark}
            onToggleDark={toggleDarkMode}
          />
        );
      
      default:
        return <LandingPage onGetStarted={handleGetStarted} />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation - only show if not on landing page */}
      {currentView !== 'landing' && (
        <Navigation
          currentView={currentView}
          onViewChange={handleViewChange}
          isDark={isDark}
          onToggleDark={toggleDarkMode}
        />
      )}

      {/* Main Content */}
      <main className={currentView === 'landing' ? '' : 'min-h-[calc(100vh-4rem)]'}>
        {renderCurrentView()}
      </main>

      {/* Add Expense Modal */}
      <AddExpenseModal
        isOpen={isAddExpenseOpen}
        onClose={() => setIsAddExpenseOpen(false)}
        onSubmit={handleExpenseSubmit}
      />

      {/* Toast Notifications */}
      <Toaster 
        position="bottom-right"
        toastOptions={{
          style: {
            background: isDark ? '#1e293b' : '#ffffff',
            border: isDark ? '1px solid #334155' : '1px solid #e2e8f0',
            color: isDark ? '#f8fafc' : '#0f172a',
          },
        }}
      />

      {/* Loading States and Animations */}
      <style jsx global>{`
        @keyframes slideInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-slide-in {
          animation: slideInUp 0.5s ease-out;
        }

        .animate-pulse-custom {
          animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }

        @keyframes pulse {
          0%, 100% {
            opacity: 1;
          }
          50% {
            opacity: 0.5;
          }
        }

        /* Smooth transitions for theme switching */
        * {
          transition: background-color 0.3s ease, border-color 0.3s ease, color 0.3s ease;
        }

        /* Custom scrollbar */
        ::-webkit-scrollbar {
          width: 8px;
        }

        ::-webkit-scrollbar-track {
          background: var(--muted);
          border-radius: 4px;
        }

        ::-webkit-scrollbar-thumb {
          background: var(--muted-foreground);
          border-radius: 4px;
        }

        ::-webkit-scrollbar-thumb:hover {
          background: var(--foreground);
        }

        /* Mobile responsiveness improvements */
        @media (max-width: 640px) {
          .animate-slide-in {
            animation-delay: 0.1s;
          }
        }
      `}</style>
    </div>
  );
}