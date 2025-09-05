'use client';

import { useState, useEffect } from 'react';
import { MapPin, Copy, Check } from 'lucide-react';
import { Card } from './Card';
import { Button } from './Button';
import { ButtonGroup } from './ButtonGroup';
import { AlertBanner } from './AlertBanner';
import { StateRights } from '@/lib/types';
import { DEFAULT_STATE_RIGHTS, US_STATES } from '@/lib/constants';
import { getCurrentLocation, getStateFromCoordinates, copyToClipboard } from '@/lib/utils';

export function RightsGuide() {
  const [selectedState, setSelectedState] = useState<string>('General');
  const [stateRights, setStateRights] = useState<StateRights>(DEFAULT_STATE_RIGHTS);
  const [isLoadingLocation, setIsLoadingLocation] = useState(false);
  const [copiedItems, setCopiedItems] = useState<Set<string>>(new Set());

  const handleLocationDetection = async () => {
    setIsLoadingLocation(true);
    try {
      const location = await getCurrentLocation();
      if (location) {
        const state = await getStateFromCoordinates(location.latitude, location.longitude);
        if (state) {
          setSelectedState(state);
          // In a real app, you'd fetch state-specific rights from an API
          setStateRights({
            ...DEFAULT_STATE_RIGHTS,
            state: state
          });
        }
      }
    } catch (error) {
      console.error('Error detecting location:', error);
    } finally {
      setIsLoadingLocation(false);
    }
  };

  const handleCopy = async (text: string, itemId: string) => {
    const success = await copyToClipboard(text);
    if (success) {
      setCopiedItems(prev => new Set(prev).add(itemId));
      setTimeout(() => {
        setCopiedItems(prev => {
          const newSet = new Set(prev);
          newSet.delete(itemId);
          return newSet;
        });
      }, 2000);
    }
  };

  return (
    <div className="space-y-6">
      {/* Location Selection */}
      <Card>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-white">Your Location</h2>
            <Button
              variant="secondary"
              onClick={handleLocationDetection}
              disabled={isLoadingLocation}
              className="flex items-center space-x-2"
            >
              <MapPin className="h-4 w-4" />
              <span>{isLoadingLocation ? 'Detecting...' : 'Auto-Detect'}</span>
            </Button>
          </div>
          
          <select
            value={selectedState}
            onChange={(e) => setSelectedState(e.target.value)}
            className="w-full p-3 rounded-lg bg-white bg-opacity-10 border border-white border-opacity-20 text-white backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-accent"
          >
            <option value="General">General (All States)</option>
            {US_STATES.map(state => (
              <option key={state} value={state} className="text-gray-900">
                {state}
              </option>
            ))}
          </select>
        </div>
      </Card>

      {/* Rights Summary */}
      <Card>
        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-white">Your Rights in {selectedState}</h2>
          <p className="text-gray-200 leading-relaxed">{stateRights.rightsSummary}</p>
        </div>
      </Card>

      {/* What to Say */}
      <Card>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-white">What to Say</h3>
            <Button
              variant="icon"
              onClick={() => handleCopy(stateRights.whatToSay.join('\n'), 'what-to-say')}
            >
              {copiedItems.has('what-to-say') ? (
                <Check className="h-4 w-4 text-green-400" />
              ) : (
                <Copy className="h-4 w-4" />
              )}
            </Button>
          </div>
          
          <div className="space-y-2">
            {stateRights.whatToSay.map((phrase, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-3 bg-green-500 bg-opacity-20 rounded-lg border border-green-400 border-opacity-30"
              >
                <span className="text-white">{phrase}</span>
                <Button
                  variant="icon"
                  onClick={() => handleCopy(phrase, `say-${index}`)}
                >
                  {copiedItems.has(`say-${index}`) ? (
                    <Check className="h-4 w-4 text-green-400" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </Button>
              </div>
            ))}
          </div>
        </div>
      </Card>

      {/* What NOT to Say */}
      <Card>
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-white">What NOT to Say/Do</h3>
          
          <div className="space-y-2">
            {stateRights.whatNotToSay.map((phrase, index) => (
              <div
                key={index}
                className="p-3 bg-red-500 bg-opacity-20 rounded-lg border border-red-400 border-opacity-30"
              >
                <span className="text-white">{phrase}</span>
              </div>
            ))}
          </div>
        </div>
      </Card>

      {/* Relevant Laws */}
      <Card>
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-white">Relevant Laws</h3>
          
          <div className="space-y-2">
            {stateRights.relevantLaws.map((law, index) => (
              <div
                key={index}
                className="p-3 bg-blue-500 bg-opacity-20 rounded-lg border border-blue-400 border-opacity-30"
              >
                <span className="text-white text-sm">{law}</span>
              </div>
            ))}
          </div>
        </div>
      </Card>

      <AlertBanner variant="info">
        <div className="text-sm">
          <strong>Important:</strong> This information is for educational purposes only and does not constitute legal advice. 
          Laws vary by jurisdiction and situation. Consider consulting with a qualified attorney for specific legal guidance.
        </div>
      </AlertBanner>
    </div>
  );
}
