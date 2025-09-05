'use client';

import React, { useState } from 'react';
import { Copy, Check, MessageSquare } from 'lucide-react';
import { ScenarioType, Script } from '@/types';
import { getScriptsByScenario, getAvailableScenarios, getScenarioDisplayName, getScenarioDescription } from '@/data/scripts';
import { copyToClipboard } from '@/lib/utils';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import ButtonGroup from '@/components/ui/ButtonGroup';

interface ScriptSelectorProps {
  language?: 'en' | 'es';
}

const ScriptSelector: React.FC<ScriptSelectorProps> = ({ language = 'en' }) => {
  const [selectedScenario, setSelectedScenario] = useState<ScenarioType>('traffic_stop');
  const [copiedScripts, setCopiedScripts] = useState<Set<string>>(new Set());
  
  const scenarios = getAvailableScenarios();
  const scripts = getScriptsByScenario(selectedScenario, language);

  const handleCopyScript = async (script: Script) => {
    const success = await copyToClipboard(script.scriptText);
    if (success) {
      setCopiedScripts(prev => new Set(prev).add(script.id));
      setTimeout(() => {
        setCopiedScripts(prev => {
          const newSet = new Set(prev);
          newSet.delete(script.id);
          return newSet;
        });
      }, 2000);
    }
  };

  return (
    <Card className="mb-6">
      <div className="space-y-4">
        <div className="flex items-center space-x-2">
          <MessageSquare className="h-5 w-5 text-primary" />
          <h2 className="text-xl font-bold text-text">De-escalation Scripts</h2>
        </div>
        
        <p className="text-sm text-gray-600">
          Pre-written scripts to help you communicate calmly and assert your rights in various situations.
        </p>

        {/* Scenario Selection */}
        <div className="space-y-2">
          <h3 className="font-semibold text-text">Select Scenario:</h3>
          <div className="grid grid-cols-1 gap-2">
            {scenarios.map((scenario) => (
              <Button
                key={scenario}
                variant={selectedScenario === scenario ? 'primary' : 'secondary'}
                size="sm"
                onClick={() => setSelectedScenario(scenario)}
                className="justify-start text-left"
              >
                <div>
                  <div className="font-medium">{getScenarioDisplayName(scenario)}</div>
                  <div className="text-xs opacity-75">{getScenarioDescription(scenario)}</div>
                </div>
              </Button>
            ))}
          </div>
        </div>

        {/* Scripts Display */}
        <div className="space-y-3">
          <h3 className="font-semibold text-text">
            Scripts for {getScenarioDisplayName(selectedScenario)}
          </h3>
          
          {scripts.length > 0 ? (
            <div className="space-y-3">
              {scripts.map((script, index) => (
                <div key={script.id} className="p-4 bg-accent/5 rounded-md border border-accent/20">
                  <div className="flex items-start justify-between space-x-3">
                    <div className="flex-1">
                      <p className="text-text font-medium mb-2">Script {index + 1}:</p>
                      <p className="text-gray-700 leading-relaxed mb-3">"{script.scriptText}"</p>
                      {script.relatedRights.length > 0 && (
                        <div className="text-xs text-gray-500">
                          <strong>Related Rights:</strong> {script.relatedRights.join(', ')}
                        </div>
                      )}
                    </div>
                    <Button
                      variant="icon"
                      size="sm"
                      onClick={() => handleCopyScript(script)}
                      className="text-accent hover:text-accent/80"
                    >
                      {copiedScripts.has(script.id) ? (
                        <Check className="h-4 w-4 text-green-600" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 text-gray-500">
              <MessageSquare className="h-12 w-12 mx-auto mb-3 opacity-50" />
              <p>No scripts available for this scenario in {language === 'en' ? 'English' : 'Spanish'}.</p>
              <p className="text-sm mt-1">More scripts are being added regularly.</p>
            </div>
          )}
        </div>

        {/* Language Toggle */}
        <div className="pt-4 border-t border-gray-200">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-gray-700">Language:</span>
            <ButtonGroup variant="horizontal">
              <Button
                variant={language === 'en' ? 'primary' : 'secondary'}
                size="sm"
                onClick={() => {/* Language switching would be handled by parent component */}}
              >
                English
              </Button>
              <Button
                variant={language === 'es' ? 'primary' : 'secondary'}
                size="sm"
                onClick={() => {/* Language switching would be handled by parent component */}}
              >
                Español
              </Button>
            </ButtonGroup>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default ScriptSelector;

