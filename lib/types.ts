export interface User {
  userId: string;
  preferredLanguage: 'en' | 'es';
  emergencyContacts: EmergencyContact[];
  savedGuides: string[];
  interactionHistory: Interaction[];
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
  scenario: string;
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
    state?: string;
  };
  recordingUrl?: string;
  summary: string;
}

export interface LocationData {
  latitude: number;
  longitude: number;
  state?: string;
  city?: string;
}
