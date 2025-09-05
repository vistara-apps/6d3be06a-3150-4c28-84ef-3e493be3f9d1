// Core data model types based on specifications

export interface User {
  userId: string; // Farcaster ID
  preferredLanguage: 'en' | 'es';
  emergencyContacts: EmergencyContact[];
  savedGuides: string[]; // Array of state codes
  interactionHistory: string[]; // Array of interaction IDs
}

export interface EmergencyContact {
  id: string;
  name: string;
  phone: string;
  relationship: string;
}

export interface StateRights {
  state: string;
  rightsSummary: string;
  whatToSay: string[];
  whatNotToSay: string[];
  relevantLaws: string[];
}

export interface Script {
  id: string;
  scenario: ScenarioType;
  language: 'en' | 'es';
  scriptText: string;
  relatedRights: string[];
}

export interface Interaction {
  id: string;
  userId: string;
  timestamp: Date;
  location: {
    latitude: number;
    longitude: number;
    state: string;
  };
  recordingUrl?: string;
  summary: string;
  duration?: number;
}

export type ScenarioType = 
  | 'traffic_stop'
  | 'street_encounter'
  | 'home_visit'
  | 'arrest'
  | 'search'
  | 'questioning';

export type AlertType = 'info' | 'warning' | 'emergency';

export interface LocationData {
  latitude: number;
  longitude: number;
  state: string;
  accuracy: number;
}

// Component prop types
export interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'icon';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  loading?: boolean;
  onClick?: () => void;
  children: React.ReactNode;
  className?: string;
}

export interface CardProps {
  variant?: 'default' | 'interactive';
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

export interface AlertBannerProps {
  type: AlertType;
  message: string;
  onClose?: () => void;
  className?: string;
}

// App state types
export interface AppState {
  user: User | null;
  currentLocation: LocationData | null;
  selectedState: string | null;
  isRecording: boolean;
  recordingStartTime: Date | null;
  emergencyMode: boolean;
}

// API response types
export interface GeolocationResponse {
  state: string;
  latitude: number;
  longitude: number;
  accuracy: number;
}

export interface SMSAlert {
  to: string;
  message: string;
  location: LocationData;
  timestamp: Date;
}

