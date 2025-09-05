'use client';

import React, { useState } from 'react';
import { MapPin, ChevronDown } from 'lucide-react';
import { getStateName } from '@/lib/utils';
import { getAvailableStates } from '@/data/stateRights';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';

interface StateSelectorProps {
  selectedState: string | null;
  onStateSelect: (state: string) => void;
  onLocationRequest: () => void;
  isLoadingLocation?: boolean;
}

const StateSelector: React.FC<StateSelectorProps> = ({
  selectedState,
  onStateSelect,
  onLocationRequest,
  isLoadingLocation = false
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const availableStates = getAvailableStates();

  return (
    <Card className="mb-6">
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-text">Select Your State</h3>
          <Button
            variant="secondary"
            size="sm"
            onClick={onLocationRequest}
            loading={isLoadingLocation}
            className="flex items-center space-x-2"
          >
            <MapPin className="h-4 w-4" />
            <span>Use Location</span>
          </Button>
        </div>

        <div className="relative">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="w-full flex items-center justify-between p-3 border border-gray-300 rounded-md bg-white hover:border-primary/50 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary"
          >
            <span className="text-left">
              {selectedState ? getStateName(selectedState) : 'Choose your state...'}
            </span>
            <ChevronDown className={`h-4 w-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
          </button>

          {isOpen && (
            <div className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-md shadow-lg max-h-60 overflow-auto">
              {availableStates.map((state) => (
                <button
                  key={state}
                  onClick={() => {
                    onStateSelect(state);
                    setIsOpen(false);
                  }}
                  className="w-full text-left px-3 py-2 hover:bg-gray-50 focus:bg-gray-50 focus:outline-none"
                >
                  {getStateName(state)}
                </button>
              ))}
            </div>
          )}
        </div>

        {selectedState && (
          <div className="text-sm text-gray-600">
            Rights information for <strong>{getStateName(selectedState)}</strong> is now loaded.
          </div>
        )}
      </div>
    </Card>
  );
};

export default StateSelector;

