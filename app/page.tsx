'use client';

import { useState, useEffect } from 'react';
import { useMiniKit } from '@coinbase/onchainkit/minikit';
import { Shield, MessageSquare, AlertTriangle, History, ChevronRight } from 'lucide-react';
import { AppShell } from '@/components/AppShell';
import { Card } from '@/components/Card';
import { Button } from '@/components/Button';
import { ButtonGroup } from '@/components/ButtonGroup';
import { RightsGuide } from '@/components/RightsGuide';
import { DeEscalationScripts } from '@/components/DeEscalationScripts';
import { EmergencyTools } from '@/components/EmergencyTools';

type ActiveSection = 'home' | 'rights' | 'scripts' | 'emergency' | 'history';

export default function HomePage() {
  const [activeSection, setActiveSection] = useState<ActiveSection>('home');
  const { setFrameReady } = useMiniKit();

  useEffect(() => {
    setFrameReady();
  }, [setFrameReady]);

  const renderContent = () => {
    switch (activeSection) {
      case 'rights':
        return <RightsGuide />;
      case 'scripts':
        return <DeEscalationScripts />;
      case 'emergency':
        return <EmergencyTools />;
      case 'history':
        return <InteractionHistory />;
      default:
        return <HomeContent onNavigate={setActiveSection} />;
    }
  };

  return (
    <AppShell>
      {activeSection !== 'home' && (
        <div className="mb-4">
          <Button
            variant="secondary"
            onClick={() => setActiveSection('home')}
            className="flex items-center space-x-2"
          >
            <span>← Back to Home</span>
          </Button>
        </div>
      )}
      
      {renderContent()}
    </AppShell>
  );
}

function HomeContent({ onNavigate }: { onNavigate: (section: ActiveSection) => void }) {
  return (
    <div className="space-y-6">
      {/* Hero Section */}
      <Card className="text-center">
        <div className="space-y-4">
          <div className="flex justify-center">
            <Shield className="h-16 w-16 text-accent" />
          </div>
          <h1 className="text-3xl font-bold text-white">Know Your Rights Cards</h1>
          <p className="text-gray-200 text-lg leading-relaxed">
            Instant access to your rights and de-escalation tools, anywhere, anytime.
          </p>
          <p className="text-gray-300">
            Your quick guide about text, point to one raw relations during law enforcement interactions.
          </p>
        </div>
      </Card>

      {/* Quick Access Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card 
          variant="interactive"
          onClick={() => onNavigate('rights')}
          className="cursor-pointer"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Shield className="h-8 w-8 text-accent" />
              <div>
                <h3 className="text-lg font-semibold text-white">My Rights</h3>
                <p className="text-gray-300 text-sm">State-specific rights guide</p>
              </div>
            </div>
            <ChevronRight className="h-5 w-5 text-gray-400" />
          </div>
        </Card>

        <Card 
          variant="interactive"
          onClick={() => onNavigate('scripts')}
          className="cursor-pointer"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <MessageSquare className="h-8 w-8 text-accent" />
              <div>
                <h3 className="text-lg font-semibold text-white">De-escalation Scripts</h3>
                <p className="text-gray-300 text-sm">What to say in critical moments</p>
              </div>
            </div>
            <ChevronRight className="h-5 w-5 text-gray-400" />
          </div>
        </Card>

        <Card 
          variant="interactive"
          onClick={() => onNavigate('emergency')}
          className="cursor-pointer"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <AlertTriangle className="h-8 w-8 text-red-400" />
              <div>
                <h3 className="text-lg font-semibold text-white">Emergency Tools</h3>
                <p className="text-gray-300 text-sm">Recording & alert features</p>
              </div>
            </div>
            <ChevronRight className="h-5 w-5 text-gray-400" />
          </div>
        </Card>

        <Card 
          variant="interactive"
          onClick={() => onNavigate('history')}
          className="cursor-pointer"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <History className="h-8 w-8 text-accent" />
              <div>
                <h3 className="text-lg font-semibold text-white">Interaction History</h3>
                <p className="text-gray-300 text-sm">Past interactions & summaries</p>
              </div>
            </div>
            <ChevronRight className="h-5 w-5 text-gray-400" />
          </div>
        </Card>
      </div>

      {/* Featured Guide */}
      <Card>
        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-white">Vive a system-wide one-page guide:</h2>
          <p className="text-gray-200">One page guide to during law enforcement</p>
          <p className="text-gray-300 text-sm">
            In reality one law relations former access provide facility carriers 
            as they decide themselves create the restrictions. Legality and 
            goal set be satisfaction doorstep on newly process.
          </p>
          
          <div className="space-y-3">
            <div className="flex items-start space-x-3">
              <div className="w-6 h-6 bg-accent bg-opacity-20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-accent text-sm font-bold">1</span>
              </div>
              <div>
                <h4 className="font-medium text-white">Curt others dyter hen allocations</h4>
                <p className="text-gray-300 text-sm">
                  Chart structure and debate-related under list area law our 
                  capability let one instead super per-course source you in 
                  these saved directly are essential big a complete even build into 
                  content, and and on grand any country.
                </p>
              </div>
            </div>
            
            <div className="flex items-start space-x-3">
              <div className="w-6 h-6 bg-accent bg-opacity-20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-accent text-sm font-bold">2</span>
              </div>
              <div>
                <h4 className="font-medium text-white">Cheaten fing Scared Summary</h4>
                <p className="text-gray-300 text-sm">
                  Smart personal is definitely and have been more aware 
                  permitted former over interactions electronic innovative that 
                  could during recent site, but easier answering.
                </p>
              </div>
            </div>
          </div>
          
          <ButtonGroup variant="horizontal">
            <Button 
              variant="primary"
              onClick={() => onNavigate('rights')}
            >
              Know My Rights
            </Button>
            <Button 
              variant="secondary"
              onClick={() => onNavigate('scripts')}
            >
              See Scripts
            </Button>
          </ButtonGroup>
        </div>
      </Card>

      {/* Pricing Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card className="relative">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-accent font-medium">Location</span>
              <span className="text-2xl font-bold text-white">$5.00</span>
            </div>
            <Button variant="primary" className="w-full">
              Purchase
            </Button>
          </div>
        </Card>

        <Card className="relative">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-accent font-medium">Staconda</span>
              <span className="text-2xl font-bold text-white">$9,500</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="px-2 py-1 bg-yellow-500 bg-opacity-20 text-yellow-400 text-xs rounded">
                📊 Shares
              </span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}

function InteractionHistory() {
  return (
    <div className="space-y-6">
      <Card>
        <div className="text-center space-y-4">
          <History className="h-16 w-16 text-accent mx-auto" />
          <h2 className="text-xl font-semibold text-white">Interaction History</h2>
          <p className="text-gray-300">
            Your past interactions and generated summaries will appear here.
          </p>
          <p className="text-gray-400 text-sm">
            No interactions recorded yet. Use the Emergency Tools to start recording.
          </p>
        </div>
      </Card>
    </div>
  );
}
