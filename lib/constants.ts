import { StateRights, Script } from './types';

export const US_STATES = [
  'Alabama', 'Alaska', 'Arizona', 'Arkansas', 'California', 'Colorado',
  'Connecticut', 'Delaware', 'Florida', 'Georgia', 'Hawaii', 'Idaho',
  'Illinois', 'Indiana', 'Iowa', 'Kansas', 'Kentucky', 'Louisiana',
  'Maine', 'Maryland', 'Massachusetts', 'Michigan', 'Minnesota',
  'Mississippi', 'Missouri', 'Montana', 'Nebraska', 'Nevada',
  'New Hampshire', 'New Jersey', 'New Mexico', 'New York',
  'North Carolina', 'North Dakota', 'Ohio', 'Oklahoma', 'Oregon',
  'Pennsylvania', 'Rhode Island', 'South Carolina', 'South Dakota',
  'Tennessee', 'Texas', 'Utah', 'Vermont', 'Virginia', 'Washington',
  'West Virginia', 'Wisconsin', 'Wyoming'
];

export const DEFAULT_STATE_RIGHTS: StateRights = {
  state: 'General',
  rightsSummary: 'You have the right to remain silent, the right to refuse searches without a warrant, and the right to ask if you are free to leave.',
  whatToSay: [
    'I am exercising my right to remain silent.',
    'I do not consent to any searches.',
    'Am I free to leave?',
    'I would like to speak to a lawyer.',
    'I am not resisting arrest.'
  ],
  whatNotToSay: [
    'Don\'t argue or resist physically',
    'Don\'t provide false information',
    'Don\'t consent to searches',
    'Don\'t answer questions without a lawyer',
    'Don\'t make sudden movements'
  ],
  relevantLaws: [
    'Fourth Amendment - Protection against unreasonable searches',
    'Fifth Amendment - Right to remain silent',
    'Sixth Amendment - Right to legal counsel'
  ]
};

export const DE_ESCALATION_SCRIPTS: Script[] = [
  {
    id: '1',
    scenario: 'Traffic Stop',
    language: 'en',
    scriptText: 'Officer, I understand you\'re doing your job. I\'m going to keep my hands visible and follow your instructions. I am exercising my right to remain silent and do not consent to any searches.',
    relatedRights: ['right-to-remain-silent', 'no-consent-to-search']
  },
  {
    id: '2',
    scenario: 'Street Encounter',
    language: 'en',
    scriptText: 'Good day, officer. Am I free to leave? I prefer to exercise my right to remain silent. I do not consent to any searches of my person or belongings.',
    relatedRights: ['right-to-leave', 'right-to-remain-silent']
  },
  {
    id: '3',
    scenario: 'Home Visit',
    language: 'en',
    scriptText: 'Officer, I do not consent to you entering my home without a warrant. I am exercising my right to remain silent. Please show me your warrant if you have one.',
    relatedRights: ['warrant-requirement', 'right-to-remain-silent']
  },
  {
    id: '4',
    scenario: 'Traffic Stop',
    language: 'es',
    scriptText: 'Oficial, entiendo que está haciendo su trabajo. Voy a mantener mis manos visibles y seguir sus instrucciones. Estoy ejerciendo mi derecho a permanecer en silencio y no consiento ningún registro.',
    relatedRights: ['right-to-remain-silent', 'no-consent-to-search']
  }
];

export const EMERGENCY_ALERT_TEMPLATE = (location: string, timestamp: string) => 
  `EMERGENCY ALERT: I am currently in a situation that requires attention. Location: ${location}. Time: ${timestamp}. Please check on me or contact authorities if you don't hear from me soon.`;
