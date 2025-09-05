'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Mic, MicOff, Square, Play, Pause, AlertTriangle, Phone } from 'lucide-react';
import { formatDuration, generateEmergencyMessage } from '@/lib/utils';
import { LocationData, EmergencyContact } from '@/types';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import AlertBanner from '@/components/ui/AlertBanner';

interface EmergencyRecorderProps {
  emergencyContacts: EmergencyContact[];
  currentLocation: LocationData | null;
  onEmergencyAlert: (message: string, contacts: EmergencyContact[]) => void;
}

const EmergencyRecorder: React.FC<EmergencyRecorderProps> = ({
  emergencyContacts,
  currentLocation,
  onEmergencyAlert
}) => {
  const [isRecording, setIsRecording] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const [audioBlob, setAudioBlob] = useState<Blob | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showEmergencyConfirm, setShowEmergencyConfirm] = useState(false);
  
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
      if (mediaRecorderRef.current && mediaRecorderRef.current.state === 'recording') {
        mediaRecorderRef.current.stop();
      }
    };
  }, []);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          sampleRate: 44100
        }
      });
      
      const mediaRecorder = new MediaRecorder(stream, {
        mimeType: 'audio/webm;codecs=opus'
      });
      
      const chunks: BlobPart[] = [];
      
      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          chunks.push(event.data);
        }
      };
      
      mediaRecorder.onstop = () => {
        const blob = new Blob(chunks, { type: 'audio/webm;codecs=opus' });
        setAudioBlob(blob);
        stream.getTracks().forEach(track => track.stop());
      };
      
      mediaRecorderRef.current = mediaRecorder;
      mediaRecorder.start();
      setIsRecording(true);
      setRecordingTime(0);
      
      intervalRef.current = setInterval(() => {
        setRecordingTime(prev => prev + 1);
      }, 1000);
      
    } catch (error) {
      console.error('Error starting recording:', error);
      alert('Unable to access microphone. Please check your permissions.');
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state === 'recording') {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    }
  };

  const playRecording = () => {
    if (audioBlob && !isPlaying) {
      const audioUrl = URL.createObjectURL(audioBlob);
      const audio = new Audio(audioUrl);
      audioRef.current = audio;
      
      audio.onended = () => {
        setIsPlaying(false);
        URL.revokeObjectURL(audioUrl);
      };
      
      audio.play();
      setIsPlaying(true);
    } else if (audioRef.current && isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    }
  };

  const handleEmergencyAlert = () => {
    if (!currentLocation) {
      alert('Location is required for emergency alerts. Please enable location services.');
      return;
    }

    if (emergencyContacts.length === 0) {
      alert('No emergency contacts configured. Please add contacts in settings.');
      return;
    }

    const message = generateEmergencyMessage(currentLocation);
    onEmergencyAlert(message, emergencyContacts);
    setShowEmergencyConfirm(false);
  };

  const emergencyAction = () => {
    // Start recording immediately
    if (!isRecording) {
      startRecording();
    }
    
    // Show confirmation for alert
    setShowEmergencyConfirm(true);
  };

  return (
    <Card className="mb-6 border-red-200 bg-red-50">
      <div className="space-y-4">
        <div className="flex items-center space-x-2">
          <AlertTriangle className="h-5 w-5 text-red-600" />
          <h2 className="text-xl font-bold text-red-800">Emergency Tools</h2>
        </div>

        {showEmergencyConfirm && (
          <AlertBanner
            type="emergency"
            message="Emergency mode activated! Recording started. Send alert to your emergency contacts?"
            onClose={() => setShowEmergencyConfirm(false)}
          />
        )}

        {/* Emergency Action Button */}
        <div className="text-center">
          <Button
            variant="primary"
            size="lg"
            onClick={emergencyAction}
            className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-4 animate-pulse-emergency"
          >
            <AlertTriangle className="h-6 w-6 mr-2" />
            EMERGENCY ACTION
          </Button>
          <p className="text-xs text-red-600 mt-2">
            Tap to start recording and prepare emergency alert
          </p>
        </div>

        {/* Recording Controls */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-text">Audio Recording</h3>
            {isRecording && (
              <div className="flex items-center space-x-2 text-red-600">
                <div className="w-2 h-2 bg-red-600 rounded-full animate-pulse"></div>
                <span className="text-sm font-mono">{formatDuration(recordingTime)}</span>
              </div>
            )}
          </div>

          <div className="flex items-center space-x-2">
            {!isRecording ? (
              <Button
                variant="secondary"
                onClick={startRecording}
                className="flex items-center space-x-2"
              >
                <Mic className="h-4 w-4" />
                <span>Start Recording</span>
              </Button>
            ) : (
              <Button
                variant="primary"
                onClick={stopRecording}
                className="flex items-center space-x-2 bg-red-600 hover:bg-red-700"
              >
                <Square className="h-4 w-4" />
                <span>Stop Recording</span>
              </Button>
            )}

            {audioBlob && !isRecording && (
              <Button
                variant="secondary"
                onClick={playRecording}
                className="flex items-center space-x-2"
              >
                {isPlaying ? (
                  <>
                    <Pause className="h-4 w-4" />
                    <span>Pause</span>
                  </>
                ) : (
                  <>
                    <Play className="h-4 w-4" />
                    <span>Play</span>
                  </>
                )}
              </Button>
            )}
          </div>
        </div>

        {/* Emergency Alert */}
        {showEmergencyConfirm && (
          <div className="space-y-3 p-4 bg-red-100 rounded-md border border-red-300">
            <h4 className="font-semibold text-red-800">Send Emergency Alert?</h4>
            <p className="text-sm text-red-700">
              This will send your location and an emergency message to {emergencyContacts.length} contact(s):
            </p>
            <ul className="text-sm text-red-700 space-y-1">
              {emergencyContacts.slice(0, 3).map((contact) => (
                <li key={contact.id} className="flex items-center space-x-2">
                  <Phone className="h-3 w-3" />
                  <span>{contact.name} ({contact.phone})</span>
                </li>
              ))}
              {emergencyContacts.length > 3 && (
                <li className="text-xs">...and {emergencyContacts.length - 3} more</li>
              )}
            </ul>
            <div className="flex space-x-2">
              <Button
                variant="primary"
                size="sm"
                onClick={handleEmergencyAlert}
                className="bg-red-600 hover:bg-red-700"
              >
                Send Alert Now
              </Button>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => setShowEmergencyConfirm(false)}
              >
                Cancel
              </Button>
            </div>
          </div>
        )}

        {/* Status Information */}
        <div className="text-xs text-gray-600 space-y-1">
          <p>• Recording will continue until manually stopped</p>
          <p>• Audio is stored locally on your device</p>
          <p>• Emergency alerts include your current location</p>
          {!currentLocation && (
            <p className="text-red-600">• Location services required for emergency alerts</p>
          )}
        </div>
      </div>
    </Card>
  );
};

export default EmergencyRecorder;

