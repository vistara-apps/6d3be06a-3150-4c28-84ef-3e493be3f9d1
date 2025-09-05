'use client';

import React, { useState } from 'react';
import { Copy, Check, BookOpen, AlertTriangle } from 'lucide-react';
import { StateRights } from '@/types';
import { copyToClipboard } from '@/lib/utils';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import ButtonGroup from '@/components/ui/ButtonGroup';

interface RightsGuideProps {
  rightsData: StateRights;
}

const RightsGuide: React.FC<RightsGuideProps> = ({ rightsData }) => {
  const [activeTab, setActiveTab] = useState<'summary' | 'say' | 'dont-say' | 'laws'>('summary');
  const [copiedItems, setCopiedItems] = useState<Set<string>>(new Set());

  const handleCopy = async (text: string, id: string) => {
    const success = await copyToClipboard(text);
    if (success) {
      setCopiedItems(prev => new Set(prev).add(id));
      setTimeout(() => {
        setCopiedItems(prev => {
          const newSet = new Set(prev);
          newSet.delete(id);
          return newSet;
        });
      }, 2000);
    }
  };

  const tabs = [
    { id: 'summary', label: 'Overview', icon: BookOpen },
    { id: 'say', label: 'What to Say', icon: Check },
    { id: 'dont-say', label: 'What NOT to Say', icon: AlertTriangle },
    { id: 'laws', label: 'Relevant Laws', icon: BookOpen }
  ] as const;

  return (
    <Card className="mb-6">
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-text">Your Rights Guide</h2>
        
        {/* Tab Navigation */}
        <div className="flex flex-wrap gap-2">
          {tabs.map(({ id, label, icon: Icon }) => (
            <Button
              key={id}
              variant={activeTab === id ? 'primary' : 'secondary'}
              size="sm"
              onClick={() => setActiveTab(id)}
              className="flex items-center space-x-1"
            >
              <Icon className="h-4 w-4" />
              <span>{label}</span>
            </Button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="min-h-[200px]">
          {activeTab === 'summary' && (
            <div className="space-y-4">
              <h3 className="font-semibold text-text">Rights Summary</h3>
              <p className="text-gray-700 leading-relaxed">{rightsData.rightsSummary}</p>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => handleCopy(rightsData.rightsSummary, 'summary')}
                className="flex items-center space-x-2"
              >
                {copiedItems.has('summary') ? (
                  <Check className="h-4 w-4 text-green-600" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
                <span>{copiedItems.has('summary') ? 'Copied!' : 'Copy Summary'}</span>
              </Button>
            </div>
          )}

          {activeTab === 'say' && (
            <div className="space-y-4">
              <h3 className="font-semibold text-text text-green-700">✓ What TO Say</h3>
              <div className="space-y-3">
                {rightsData.whatToSay.map((phrase, index) => (
                  <div key={index} className="flex items-start space-x-3 p-3 bg-green-50 rounded-md border border-green-200">
                    <div className="flex-1">
                      <p className="text-green-800 font-medium">"{phrase}"</p>
                    </div>
                    <Button
                      variant="icon"
                      size="sm"
                      onClick={() => handleCopy(phrase, `say-${index}`)}
                      className="text-green-600 hover:text-green-700"
                    >
                      {copiedItems.has(`say-${index}`) ? (
                        <Check className="h-4 w-4" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'dont-say' && (
            <div className="space-y-4">
              <h3 className="font-semibold text-text text-red-700">✗ What NOT to Say</h3>
              <div className="space-y-3">
                {rightsData.whatNotToSay.map((phrase, index) => (
                  <div key={index} className="flex items-start space-x-3 p-3 bg-red-50 rounded-md border border-red-200">
                    <div className="flex-1">
                      <p className="text-red-800 font-medium">"{phrase}"</p>
                    </div>
                    <Button
                      variant="icon"
                      size="sm"
                      onClick={() => handleCopy(`AVOID: ${phrase}`, `dont-say-${index}`)}
                      className="text-red-600 hover:text-red-700"
                    >
                      {copiedItems.has(`dont-say-${index}`) ? (
                        <Check className="h-4 w-4" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'laws' && (
            <div className="space-y-4">
              <h3 className="font-semibold text-text">Relevant Laws</h3>
              <div className="space-y-3">
                {rightsData.relevantLaws.map((law, index) => (
                  <div key={index} className="p-3 bg-blue-50 rounded-md border border-blue-200">
                    <p className="text-blue-800 text-sm">{law}</p>
                  </div>
                ))}
              </div>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => handleCopy(rightsData.relevantLaws.join('\n'), 'laws')}
                className="flex items-center space-x-2"
              >
                {copiedItems.has('laws') ? (
                  <Check className="h-4 w-4 text-green-600" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
                <span>{copiedItems.has('laws') ? 'Copied!' : 'Copy All Laws'}</span>
              </Button>
            </div>
          )}
        </div>
      </div>
    </Card>
  );
};

export default RightsGuide;

