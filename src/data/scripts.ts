import { Script, ScenarioType } from '@/types';

/**
 * De-escalation scripts for various scenarios in multiple languages
 */
export const deEscalationScripts: Script[] = [
  // Traffic Stop Scripts - English
  {
    id: 'traffic_stop_en_1',
    scenario: 'traffic_stop',
    language: 'en',
    scriptText: 'Good [morning/afternoon/evening], officer. I understand you\'ve stopped me. I want to cooperate while exercising my constitutional rights. May I ask the reason for this stop?',
    relatedRights: ['Fourth Amendment', 'Right to know reason for stop']
  },
  {
    id: 'traffic_stop_en_2',
    scenario: 'traffic_stop',
    language: 'en',
    scriptText: 'Officer, I am going to remain silent and I do not consent to any searches of my person or vehicle. I am not resisting, but I am exercising my rights.',
    relatedRights: ['Fifth Amendment', 'Fourth Amendment']
  },
  {
    id: 'traffic_stop_en_3',
    scenario: 'traffic_stop',
    language: 'en',
    scriptText: 'I will provide my license, registration, and insurance as required by law. Beyond that, I am exercising my right to remain silent and would like to contact my attorney.',
    relatedRights: ['Sixth Amendment', 'Fifth Amendment']
  },

  // Traffic Stop Scripts - Spanish
  {
    id: 'traffic_stop_es_1',
    scenario: 'traffic_stop',
    language: 'es',
    scriptText: 'Buenos [días/tardes/noches], oficial. Entiendo que me ha detenido. Quiero cooperar mientras ejerzo mis derechos constitucionales. ¿Puedo preguntar la razón de esta parada?',
    relatedRights: ['Cuarta Enmienda', 'Derecho a conocer la razón de la parada']
  },
  {
    id: 'traffic_stop_es_2',
    scenario: 'traffic_stop',
    language: 'es',
    scriptText: 'Oficial, voy a permanecer en silencio y no consiento a ningún registro de mi persona o vehículo. No estoy resistiendo, pero estoy ejerciendo mis derechos.',
    relatedRights: ['Quinta Enmienda', 'Cuarta Enmienda']
  },

  // Street Encounter Scripts - English
  {
    id: 'street_encounter_en_1',
    scenario: 'street_encounter',
    language: 'en',
    scriptText: 'Hello, officer. Am I free to leave? I prefer to exercise my right to remain silent and I do not consent to any searches.',
    relatedRights: ['Fourth Amendment', 'Fifth Amendment']
  },
  {
    id: 'street_encounter_en_2',
    scenario: 'street_encounter',
    language: 'en',
    scriptText: 'I understand you want to talk to me, but I am choosing to remain silent. If I am not under arrest, I would like to leave now.',
    relatedRights: ['Fifth Amendment', 'Freedom of movement']
  },

  // Street Encounter Scripts - Spanish
  {
    id: 'street_encounter_es_1',
    scenario: 'street_encounter',
    language: 'es',
    scriptText: 'Hola, oficial. ¿Soy libre de irme? Prefiero ejercer mi derecho a permanecer en silencio y no consiento a ningún registro.',
    relatedRights: ['Cuarta Enmienda', 'Quinta Enmienda']
  },

  // Home Visit Scripts - English
  {
    id: 'home_visit_en_1',
    scenario: 'home_visit',
    language: 'en',
    scriptText: 'I do not consent to you entering my home. Do you have a warrant? I am exercising my right to remain silent and would like to speak to my attorney.',
    relatedRights: ['Fourth Amendment', 'Warrant requirement']
  },
  {
    id: 'home_visit_en_2',
    scenario: 'home_visit',
    language: 'en',
    scriptText: 'I will speak to you through the door. I do not consent to any entry or search of my home without a valid warrant signed by a judge.',
    relatedRights: ['Fourth Amendment', 'Home protection']
  },

  // Arrest Scripts - English
  {
    id: 'arrest_en_1',
    scenario: 'arrest',
    language: 'en',
    scriptText: 'I am not resisting arrest. I am exercising my right to remain silent. I want to speak to my lawyer immediately. I do not consent to any searches.',
    relatedRights: ['Fifth Amendment', 'Sixth Amendment', 'Fourth Amendment']
  },
  {
    id: 'arrest_en_2',
    scenario: 'arrest',
    language: 'en',
    scriptText: 'I understand I am under arrest. I will not answer any questions without my attorney present. Please contact my lawyer.',
    relatedRights: ['Miranda Rights', 'Sixth Amendment']
  },

  // Search Scripts - English
  {
    id: 'search_en_1',
    scenario: 'search',
    language: 'en',
    scriptText: 'I do not consent to this search. I am not resisting, but I am clearly stating that I do not give permission for you to search my person, belongings, or vehicle.',
    relatedRights: ['Fourth Amendment', 'Consent searches']
  },
  {
    id: 'search_en_2',
    scenario: 'search',
    language: 'en',
    scriptText: 'Officer, I want to be clear that I am not consenting to this search. If you are going to search anyway, I want it noted that I did not give permission.',
    relatedRights: ['Fourth Amendment', 'Legal record']
  },

  // Questioning Scripts - English
  {
    id: 'questioning_en_1',
    scenario: 'questioning',
    language: 'en',
    scriptText: 'I am exercising my right to remain silent. I will not answer any questions without my attorney present. I want to contact my lawyer now.',
    relatedRights: ['Fifth Amendment', 'Sixth Amendment']
  },
  {
    id: 'questioning_en_2',
    scenario: 'questioning',
    language: 'en',
    scriptText: 'I understand you have questions, but I choose to remain silent until I can speak with my attorney. This is my constitutional right.',
    relatedRights: ['Miranda Rights', 'Fifth Amendment']
  }
];

/**
 * Get scripts by scenario and language
 */
export function getScriptsByScenario(
  scenario: ScenarioType,
  language: 'en' | 'es' = 'en'
): Script[] {
  return deEscalationScripts.filter(
    script => script.scenario === scenario && script.language === language
  );
}

/**
 * Get all available scenarios
 */
export function getAvailableScenarios(): ScenarioType[] {
  return ['traffic_stop', 'street_encounter', 'home_visit', 'arrest', 'search', 'questioning'];
}

/**
 * Get scenario display name
 */
export function getScenarioDisplayName(scenario: ScenarioType): string {
  const displayNames: Record<ScenarioType, string> = {
    traffic_stop: 'Traffic Stop',
    street_encounter: 'Street Encounter',
    home_visit: 'Home Visit',
    arrest: 'Arrest Situation',
    search: 'Search Request',
    questioning: 'Police Questioning'
  };
  return displayNames[scenario];
}

/**
 * Get scenario description
 */
export function getScenarioDescription(scenario: ScenarioType): string {
  const descriptions: Record<ScenarioType, string> = {
    traffic_stop: 'When you are pulled over while driving',
    street_encounter: 'When approached by police in public',
    home_visit: 'When police come to your home',
    arrest: 'When you are being arrested',
    search: 'When police want to search you or your belongings',
    questioning: 'When police want to ask you questions'
  };
  return descriptions[scenario];
}

