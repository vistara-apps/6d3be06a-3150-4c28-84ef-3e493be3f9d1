'use client';

import React, { useState, useEffect } from 'react';
import { Shield, Settings, History, Globe } from 'lucide-react';
import { getStateRights, defaultRights } from '@/data/stateRights';
import { useGeolocation } from '@/hooks/useGeolocation';
import { useUserPreferences, useInteractionHistory } from '@/hooks/useLocalStorage';
import AppShell from '@/components/ui/AppShell';
import Button from '@/components/ui/Button';
import AlertBanner from '@/components/ui/AlertBanner';
import StateSelector from '@/components/features/StateSelector';
import RightsGuide from '@/components/features/RightsGuide';
import ScriptSelector from '@/components/features/ScriptSelector';
import EmergencyRecorder from '@/components/features/EmergencyRecorder';

export default function HomePage() {
  const [currentView, setCurrentView] = useState<'main' | 'settings' | 'history'>('main');
  const [showIntro, setShowIntro] = useState(false);
  
  const { location, error: locationError, loading: locationLoading, requestLocation } = useGeolocation();
  const { preferences, updatePreferences } = useUserPreferences();
  const { history, addInteraction } = useInteractionHistory();

  // Set initial state from location or preferences
  const selectedState = location?.state || preferences.selectedState;
  const rightsData = selectedState ? getStateRights(selectedState) || defaultRights : defaultRights;

  useEffect(() => {
    if (!preferences.hasSeenIntro) {
      setShowIntro(true);
    }
  }, [preferences.hasSeenIntro]);

  useEffect(() => {
    if (location?.state && location.state !== preferences.selectedState) {
      updatePreferences(prev => ({
        ...prev,
        selectedState: location.state
      }));
    }
  }, [location, preferences.selectedState, updatePreferences]);

  const handleStateSelect = (state: string) => {
    updatePreferences(prev => ({
      ...prev,
      selectedState: state
    }));
  };

  const handleLocationRequest = () => {
    requestLocation();
  };

  const handleEmergencyAlert = async (message: string, contacts: any[]) => {
    // In a real app, this would send SMS alerts via API
    console.log('Emergency alert:', { message, contacts });
    
    // For demo purposes, show browser alert
    alert(`Emergency alert would be sent to ${contacts.length} contacts:\n\n${message}`);
    
    // Record the interaction
    if (location) {
      addInteraction({
        location: {
          latitude: location.latitude,
          longitude: location.longitude,
          state: location.state
        },
        summary: 'Emergency alert activated',
        duration: 0
      });
    }
  };

  const handleLanguageChange = (language: 'en' | 'es') => {
    updatePreferences(prev => ({
      ...prev,
      language
    }));
  };

  const dismissIntro = () => {
    setShowIntro(false);
    updatePreferences(prev => ({
      ...prev,
      hasSeenIntro: true
    }));
  };

  const renderHeader = () => (
    <div className="px-4 py-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Shield className="h-6 w-6 text-primary" />
          <h1 className="text-lg font-bold text-text">Know Your Rights</h1>
        </div>
        <div className="flex items-center space-x-2">
          <Button
            variant="icon"
            size="sm"
            onClick={() => handleLanguageChange(preferences.language === 'en' ? 'es' : 'en')}
            title={`Switch to ${preferences.language === 'en' ? 'Spanish' : 'English'}`}
          >
            <Globe className="h-4 w-4" />
          </Button>
          <Button
            variant="icon"
            size="sm"
            onClick={() => setCurrentView(currentView === 'settings' ? 'main' : 'settings')}
          >
            <Settings className="h-4 w-4" />
          </Button>
          <Button
            variant="icon"
            size="sm"
            onClick={() => setCurrentView(currentView === 'history' ? 'main' : 'history')}
          >
            <History className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );

  const renderMainView = () => (
    <div className="space-y-6">
      {showIntro && (
        <AlertBanner
          type="info"
          message="Welcome to Know Your Rights Cards! This app provides instant access to your legal rights and de-escalation tools. Start by selecting your state or using your location."
          onClose={dismissIntro}
        />
      )}

      {locationError && (
        <AlertBanner
          type="warning"
          message={`Location Error: ${locationError}. You can manually select your state below.`}
        />
      )}

      <StateSelector
        selectedState={selectedState}
        onStateSelect={handleStateSelect}
        onLocationRequest={handleLocationRequest}
        isLoadingLocation={locationLoading}
      />

      {selectedState && (
        <>
          <RightsGuide rightsData={rightsData} />
          <ScriptSelector language={preferences.language} />
          <EmergencyRecorder
            emergencyContacts={preferences.emergencyContacts}
            currentLocation={location}
            onEmergencyAlert={handleEmergencyAlert}
          />
        </>
      )}

      {!selectedState && (
        <div className="text-center py-12">
          <Shield className="h-16 w-16 mx-auto mb-4 text-gray-400" />
          <h2 className="text-xl font-semibold text-gray-600 mb-2">
            Select Your State to Get Started
          </h2>
          <p className="text-gray-500">
            Choose your state above to access personalized rights information and de-escalation scripts.
          </p>
        </div>
      )}
    </div>
  );

  const renderSettingsView = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-text">Settings</h2>
        <Button variant="secondary" size="sm" onClick={() => setCurrentView('main')}>
          Back
        </Button>
      </div>

      <div className="space-y-4">
        <div>
          <h3 className="font-semibold text-text mb-2">Language</h3>
          <div className="flex space-x-2">
            <Button
              variant={preferences.language === 'en' ? 'primary' : 'secondary'}
              size="sm"
              onClick={() => handleLanguageChange('en')}
            >
              English
            </Button>
            <Button
              variant={preferences.language === 'es' ? 'primary' : 'secondary'}
              size="sm"
              onClick={() => handleLanguageChange('es')}
            >
              Español
            </Button>
          </div>
        </div>

        <div>
          <h3 className="font-semibold text-text mb-2">Emergency Contacts</h3>
          <p className="text-sm text-gray-600 mb-3">
            Add trusted contacts who will receive emergency alerts.
          </p>
          {preferences.emergencyContacts.length === 0 ? (
            <div className="text-center py-6 bg-gray-50 rounded-md">
              <p className="text-gray-500 mb-3">No emergency contacts added yet.</p>
              <Button variant="primary" size="sm">
                Add Contact
              </Button>
            </div>
          ) : (
            <div className="space-y-2">
              {preferences.emergencyContacts.map((contact) => (
                <div key={contact.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-md">
                  <div>
                    <p className="font-medium">{contact.name}</p>
                    <p className="text-sm text-gray-600">{contact.phone} • {contact.relationship}</p>
                  </div>
                  <Button variant="secondary" size="sm">
                    Edit
                  </Button>
                </div>
              ))}
              <Button variant="primary" size="sm" className="w-full">
                Add Another Contact
              </Button>
            </div>
          )}
        </div>

        <div>
          <h3 className="font-semibold text-text mb-2">Privacy & Data</h3>
          <div className="space-y-2 text-sm text-gray-600">
            <p>• All data is stored locally on your device</p>
            <p>• No personal information is sent to external servers</p>
            <p>• Location data is only used for state identification</p>
            <p>• Audio recordings remain on your device</p>
          </div>
        </div>
      </div>
    </div>
  );

  const renderHistoryView = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-text">Interaction History</h2>
        <Button variant="secondary" size="sm" onClick={() => setCurrentView('main')}>
          Back
        </Button>
      </div>

      {history.length === 0 ? (
        <div className="text-center py-12">
          <History className="h-16 w-16 mx-auto mb-4 text-gray-400" />
          <h3 className="text-lg font-semibold text-gray-600 mb-2">No Interactions Yet</h3>
          <p className="text-gray-500">
            Your interaction history will appear here when you use the emergency features.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {history.map((interaction) => (
            <div key={interaction.id} className="p-4 bg-white rounded-md border border-gray-200">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <p className="font-medium text-text">{interaction.summary}</p>
                  <p className="text-sm text-gray-600 mt-1">
                    {new Date(interaction.timestamp).toLocaleString()}
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    Location: {interaction.location.state}
                    {interaction.duration && ` • Duration: ${Math.floor(interaction.duration / 60)}:${(interaction.duration % 60).toString().padStart(2, '0')}`}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );

  return (
    <AppShell header={renderHeader()}>
      {currentView === 'main' && renderMainView()}
      {currentView === 'settings' && renderSettingsView()}
      {currentView === 'history' && renderHistoryView()}
    </AppShell>
  );
}

