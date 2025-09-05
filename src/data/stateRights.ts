import { StateRights } from '@/types';

/**
 * Comprehensive state-specific rights information
 * This data would typically come from a CMS or API in production
 */
export const stateRightsData: Record<string, StateRights> = {
  'CA': {
    state: 'CA',
    rightsSummary: 'In California, you have the right to remain silent, refuse searches without a warrant, and record police interactions in public spaces.',
    whatToSay: [
      'I am exercising my right to remain silent.',
      'I do not consent to any searches.',
      'Am I free to leave?',
      'I would like to speak to a lawyer.',
      'I am recording this interaction for my safety.'
    ],
    whatNotToSay: [
      'I have nothing to hide.',
      'Go ahead and search.',
      'I was just...',
      'It\'s not mine.',
      'I didn\'t know that was illegal.'
    ],
    relevantLaws: [
      'California Penal Code Section 148 - Resisting arrest',
      'California Vehicle Code Section 2800 - Failure to comply',
      'Fourth Amendment - Protection against unreasonable searches',
      'Fifth Amendment - Right against self-incrimination'
    ]
  },
  'NY': {
    state: 'NY',
    rightsSummary: 'New York law protects your right to remain silent, refuse consent to searches, and record police in public. Stop-and-frisk requires reasonable suspicion.',
    whatToSay: [
      'I am exercising my right to remain silent.',
      'I do not consent to this search.',
      'What is the reason for this stop?',
      'I want to speak to my lawyer.',
      'I am not resisting, but I do not consent.'
    ],
    whatNotToSay: [
      'I was speeding, wasn\'t I?',
      'Sure, you can search my car.',
      'I only had a few drinks.',
      'That\'s not my bag.',
      'I forgot I had that.'
    ],
    relevantLaws: [
      'New York Penal Law Section 195.05 - Obstructing governmental administration',
      'Terry v. Ohio - Stop and frisk standards',
      'New York Civil Rights Law Section 50-a - Police records',
      'Fourth Amendment protections'
    ]
  },
  'TX': {
    state: 'TX',
    rightsSummary: 'Texas law requires you to identify yourself if lawfully detained, but you can remain silent otherwise. You can refuse searches without a warrant.',
    whatToSay: [
      'I am exercising my right to remain silent.',
      'I do not consent to any searches.',
      'Am I being detained or am I free to go?',
      'I want my attorney present.',
      'Here is my identification as required.'
    ],
    whatNotToSay: [
      'I was just trying to get home.',
      'You can search if you want.',
      'I had a couple of beers.',
      'I don\'t know how that got there.',
      'I was going to throw that away.'
    ],
    relevantLaws: [
      'Texas Penal Code Section 38.02 - Failure to identify',
      'Texas Code of Criminal Procedure Article 14.01 - Arrest without warrant',
      'Fourth Amendment - Search and seizure protections',
      'Texas Transportation Code - Traffic stop procedures'
    ]
  },
  'FL': {
    state: 'FL',
    rightsSummary: 'Florida law allows you to remain silent and refuse searches. You must provide identification if lawfully detained during a traffic stop.',
    whatToSay: [
      'I choose to remain silent.',
      'I do not consent to any search.',
      'Am I free to leave?',
      'I want to contact my lawyer.',
      'I am complying but not consenting.'
    ],
    whatNotToSay: [
      'I was just going to the store.',
      'Feel free to look around.',
      'I only smoked a little.',
      'Someone else put that there.',
      'I didn\'t see the sign.'
    ],
    relevantLaws: [
      'Florida Statute 901.151 - Stop and frisk',
      'Florida Statute 316.072 - Obedience to police officers',
      'Fourth Amendment protections',
      'Florida Constitution Article I, Section 12 - Searches and seizures'
    ]
  },
  'IL': {
    state: 'IL',
    rightsSummary: 'Illinois protects your right to remain silent and refuse searches. Recording police is legal in public spaces.',
    whatToSay: [
      'I am invoking my right to remain silent.',
      'I do not consent to this search.',
      'What is your reasonable suspicion?',
      'I want my lawyer present.',
      'I am recording for my protection.'
    ],
    whatNotToSay: [
      'I was just driving around.',
      'Go ahead and search.',
      'I had one drink with dinner.',
      'I don\'t know whose that is.',
      'I forgot that was in there.'
    ],
    relevantLaws: [
      'Illinois Compiled Statutes 725 ILCS 5/107-14 - Temporary questioning',
      'Illinois Vehicle Code - Traffic stops',
      'Fourth Amendment protections',
      'Illinois Eavesdropping Act - Recording rights'
    ]
  }
};

/**
 * Get rights information for a specific state
 */
export function getStateRights(stateCode: string): StateRights | null {
  return stateRightsData[stateCode.toUpperCase()] || null;
}

/**
 * Get all available states
 */
export function getAvailableStates(): string[] {
  return Object.keys(stateRightsData);
}

/**
 * Default/generic rights information for states not specifically covered
 */
export const defaultRights: StateRights = {
  state: 'DEFAULT',
  rightsSummary: 'You have constitutional rights that apply nationwide, including the right to remain silent and protection against unreasonable searches.',
  whatToSay: [
    'I am exercising my right to remain silent.',
    'I do not consent to any searches.',
    'Am I free to leave?',
    'I want to speak to a lawyer.',
    'I am not resisting, but I do not consent.'
  ],
  whatNotToSay: [
    'I have nothing to hide.',
    'Go ahead and search.',
    'I was just...',
    'It\'s not mine.',
    'I didn\'t know.'
  ],
  relevantLaws: [
    'Fourth Amendment - Protection against unreasonable searches and seizures',
    'Fifth Amendment - Right against self-incrimination',
    'Sixth Amendment - Right to counsel',
    'Fourteenth Amendment - Due process protections'
  ]
};

