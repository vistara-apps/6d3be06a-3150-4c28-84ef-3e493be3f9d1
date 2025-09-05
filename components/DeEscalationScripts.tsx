'use client';

import { useState } from 'react';
import { Copy, Check, MessageSquare } from 'lucide-react';
import { Card } from './Card';
import { Button } from './Button';
import { ButtonGroup } from './ButtonGroup';
import { DE_ESCALATION_SCRIPTS } from '@/lib/constants';
import { Script } from '@/lib/types';
import { copyToClipboard } from '@/lib/utils';

export function DeEscalationScripts() {
  const [selectedLanguage, setSelectedLanguage] = useState<'en' | 'es'>('en');
  const [selectedScenario, setSelectedScenario] = useState<string>('Traffic Stop');
  const [copiedScripts, setCopiedScripts] = useState<Set<string>>(new Set());

  const filteredScripts = DE_ESCALATION_SCRIPTS.filter(
    script => script.language === selectedLanguage && script.scenario === selectedScenario
  );

  const scenarios = [...new Set(DE_ESCALATION_SCRIPTS.map(script => script.scenario))];

  const handleCopy = async (text: string, scriptId: string) => {
    const success = await copyToClipboard(text);
    if (success) {
      setCopiedScripts(prev => new Set(prev).add(scriptId));
      setTimeout(() => {
        setCopiedScripts(prev => {
          const newSet = new Set(prev);
          newSet.delete(scriptId);
          return newSet;
        });
      }, 2000);
    }
  };

  return (
    <div className="space-y-6">
      {/* Language and Scenario Selection */}
      <Card>
        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-white flex items-center space-x-2">
            <MessageSquare className="h-5 w-5" />
            <span>De-escalation Scripts</span>
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-200 mb-2">
                Language
              </label>
              <select
                value={selectedLanguage}
                onChange={(e) => setSelectedLanguage(e.target.value as 'en' | 'es')}
                className="w-full p-3 rounded-lg bg-white bg-opacity-10 border border-white border-opacity-20 text-white backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-accent"
              >
                <option value="en" className="text-gray-900">English</option>
                <option value="es" className="text-gray-900">Español</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-200 mb-2">
                Scenario
              </label>
              <select
                value={selectedScenario}
                onChange={(e) => setSelectedScenario(e.target.value)}
                className="w-full p-3 rounded-lg bg-white bg-opacity-10 border border-white border-opacity-20 text-white backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-accent"
              >
                {scenarios.map(scenario => (
                  <option key={scenario} value={scenario} className="text-gray-900">
                    {scenario}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </Card>

      {/* Scripts */}
      {filteredScripts.map((script) => (
        <Card key={script.id}>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-white">
                {script.scenario} Script
              </h3>
              <Button
                variant="icon"
                onClick={() => handleCopy(script.scriptText, script.id)}
              >
                {copiedScripts.has(script.id) ? (
                  <Check className="h-4 w-4 text-green-400" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </Button>
            </div>
            
            <div className="p-4 bg-white bg-opacity-10 rounded-lg border border-white border-opacity-20">
              <p className="text-white leading-relaxed">{script.scriptText}</p>
            </div>
            
            <div className="flex flex-wrap gap-2">
              {script.relatedRights.map((right, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-accent bg-opacity-20 text-accent text-sm rounded-full border border-accent border-opacity-30"
                >
                  {right.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                </span>
              ))}
            </div>
          </div>
        </Card>
      ))}

      {/* Quick Actions */}
      <Card>
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-white">Quick Actions</h3>
          
          <ButtonGroup variant="vertical">
            <Button
              variant="secondary"
              onClick={() => handleCopy('I am exercising my right to remain silent.', 'quick-silent')}
              className="justify-between"
            >
              <span>Copy "Right to Remain Silent"</span>
              {copiedScripts.has('quick-silent') ? (
                <Check className="h-4 w-4 text-green-400" />
              ) : (
                <Copy className="h-4 w-4" />
              )}
            </Button>
            
            <Button
              variant="secondary"
              onClick={() => handleCopy('I do not consent to any searches.', 'quick-search')}
              className="justify-between"
            >
              <span>Copy "No Consent to Search"</span>
              {copiedScripts.has('quick-search') ? (
                <Check className="h-4 w-4 text-green-400" />
              ) : (
                <Copy className="h-4 w-4" />
              )}
            </Button>
            
            <Button
              variant="secondary"
              onClick={() => handleCopy('Am I free to leave?', 'quick-leave')}
              className="justify-between"
            >
              <span>Copy "Am I Free to Leave?"</span>
              {copiedScripts.has('quick-leave') ? (
                <Check className="h-4 w-4 text-green-400" />
              ) : (
                <Copy className="h-4 w-4" />
              )}
            </Button>
          </ButtonGroup>
        </div>
      </Card>
    </div>
  );
}
