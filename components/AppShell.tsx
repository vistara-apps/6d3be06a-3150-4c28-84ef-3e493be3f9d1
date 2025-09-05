'use client';

import { ReactNode } from 'react';
import { Shield, Menu, X } from 'lucide-react';
import { useState } from 'react';

interface AppShellProps {
  children: ReactNode;
  title?: string;
}

export function AppShell({ children, title = 'Know Your Rights Cards' }: AppShellProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 via-purple-600 to-purple-800">
      {/* Header */}
      <header className="glass-card m-4 mb-0 rounded-b-none">
        <div className="flex items-center justify-between p-4">
          <div className="flex items-center space-x-3">
            <Shield className="h-8 w-8 text-accent" />
            <h1 className="text-xl font-bold text-white">{title}</h1>
          </div>
          
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="p-2 rounded-lg hover:bg-white hover:bg-opacity-10 transition-colors duration-200"
          >
            {isMenuOpen ? (
              <X className="h-6 w-6 text-white" />
            ) : (
              <Menu className="h-6 w-6 text-white" />
            )}
          </button>
        </div>
        
        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="border-t border-white border-opacity-20 p-4">
            <nav className="space-y-2">
              <a href="#rights" className="block py-2 px-4 text-white hover:bg-white hover:bg-opacity-10 rounded-lg transition-colors duration-200">
                My Rights
              </a>
              <a href="#scripts" className="block py-2 px-4 text-white hover:bg-white hover:bg-opacity-10 rounded-lg transition-colors duration-200">
                De-escalation Scripts
              </a>
              <a href="#emergency" className="block py-2 px-4 text-white hover:bg-white hover:bg-opacity-10 rounded-lg transition-colors duration-200">
                Emergency Tools
              </a>
              <a href="#history" className="block py-2 px-4 text-white hover:bg-white hover:bg-opacity-10 rounded-lg transition-colors duration-200">
                History
              </a>
            </nav>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="p-4 pt-0">
        {children}
      </main>
    </div>
  );
}
