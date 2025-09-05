'use client';

import { useState, useRef, useEffect } from 'react';
import { AlertTriangle, Phone, Record, Square, Share2, MapPin } from 'lucide-react';
import { Card } from './Card';
import { Button } from './Button';
import { ButtonGroup } from './ButtonGroup';
import { AlertBanner } from './AlertBanner';
import { getCurrentLocation, generateInteractionSummary } from '@/lib/utils';
import { EMERGENCY_ALERT_TEMPLATE } from '@/lib/constants';

export function EmergencyTools() {
  const [isRecording, setIsRecording] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const [emergencyContacts, setEmergencyContacts] = useState([
    { id: '1', name: 'Emergency Contact', phone: '911', relationship: 'Emergency Services' }
  ]);
  const [currentLocation, setCurrentLocation] = useState<string>('Unknown');
  
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const recordingIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);

  useEffect(() => {
    // Get current location on component mount
    getCurrentLocation().then(location => {
      if (location) {
        setCurrentLocation(`${location.latitude.toFixed(4)}, ${location.longitude.toFixed(4)}`);
      }
    });
  }, []);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      
      mediaRecorderRef.current = mediaRecorder;
      audioChunksRef.current = [];
      
      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };
      
      mediaRecorder.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/wav' });
        // In a real app, you'd upload this to a server
        console.log('Recording saved:', audioBlob);
      };
      
      mediaRecorder.start();
      setIsRecording(true);
      setRecordingTime(0);
      
      // Start timer
      recordingIntervalRef.current = setInterval(() => {
        setRecordingTime(prev => prev + 1);
      }, 1000);
      
    } catch (error) {
      console.error('Error starting recording:', error);
      alert('Unable to access microphone. Please check permissions.');
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      mediaRecorderRef.current.stream.getTracks().forEach(track => track.stop());
      setIsRecording(false);
      
      if (recordingIntervalRef.current) {
        clearInterval(recordingIntervalRef.current);
      }
    }
  };

  const sendEmergencyAlert = async () => {
    const timestamp = new Date().toLocaleString();
    const alertMessage = EMERGENCY_ALERT_TEMPLATE(currentLocation, timestamp);
    
    // In a real app, you'd send SMS via an API
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Emergency Alert',
          text: alertMessage,
        });
      } catch (error) {
        // Fallback to copying to clipboard
        navigator.clipboard?.writeText(alertMessage);
        alert('Emergency alert copied to clipboard. Please share with your contacts.');
      }
    } else {
      // Fallback for browsers without Web Share API
      navigator.clipboard?.writeText(alertMessage);
      alert('Emergency alert copied to clipboard. Please share with your contacts.');
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const generateSummary = () => {
    const summary = generateInteractionSummary(
      currentLocation,
      new Date(),
      recordingTime,
      'Emergency recording session'
    );
    
    if (navigator.share) {
      navigator.share({
        title: 'Interaction Summary',
        text: summary,
      });
    } else {
      navigator.clipboard?.writeText(summary);
      alert('Interaction summary copied to clipboard.');
    }
  };

  return (
    <div className="space-y-6">
      {/* Emergency Alert */}
      <Card>
        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-white flex items-center space-x-2">
            <AlertTriangle className="h-5 w-5 text-red-400" />
            <span>Emergency Alert</span>
          </h2>
          
          <AlertBanner variant="emergency">
            <div className="text-sm">
              <strong>Emergency Mode:</strong> This will send your location and an alert message to your emergency contacts.
            </div>
          </AlertBanner>
          
          <div className="flex items-center space-x-2 text-sm text-gray-200">
            <MapPin className="h-4 w-4" />
            <span>Current Location: {currentLocation}</span>
          </div>
          
          <Button
            variant="emergency"
            onClick={sendEmergencyAlert}
            className="w-full text-lg py-4"
          >
            <Phone className="h-5 w-5 mr-2" />
            Send Emergency Alert
          </Button>
        </div>
      </Card>

      {/* Recording Tools */}
      <Card>
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-white">Audio Recording</h3>
          
          <div className="text-center">
            {isRecording && (
              <div className="mb-4">
                <div className="text-2xl font-mono text-red-400 mb-2">
                  {formatTime(recordingTime)}
                </div>
                <div className="flex items-center justify-center space-x-2 text-red-400">
                  <div className="w-3 h-3 bg-red-400 rounded-full animate-pulse"></div>
                  <span className="text-sm">Recording in progress...</span>
                </div>
              </div>
            )}
            
            <ButtonGroup variant="horizontal" className="justify-center">
              {!isRecording ? (
                <Button
                  variant="emergency"
                  onClick={startRecording}
                  className="flex items-center space-x-2"
                >
                  <Record className="h-5 w-5" />
                  <span>Start Recording</span>
                </Button>
              ) : (
                <Button
                  variant="secondary"
                  onClick={stopRecording}
                  className="flex items-center space-x-2"
                >
                  <Square className="h-5 w-5" />
                  <span>Stop Recording</span>
                </Button>
              )}
            </ButtonGroup>
          </div>
          
          <AlertBanner variant="info">
            <div className="text-sm">
              <strong>Recording Tips:</strong> Keep your device visible, speak clearly, and state the time and location at the beginning of the recording.
            </div>
          </AlertBanner>
        </div>
      </Card>

      {/* Emergency Contacts */}
      <Card>
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-white">Emergency Contacts</h3>
          
          <div className="space-y-3">
            {emergencyContacts.map((contact) => (
              <div
                key={contact.id}
                className="flex items-center justify-between p-3 bg-white bg-opacity-10 rounded-lg border border-white border-opacity-20"
              >
                <div>
                  <div className="font-medium text-white">{contact.name}</div>
                  <div className="text-sm text-gray-300">{contact.relationship}</div>
                </div>
                <div className="text-white font-mono">{contact.phone}</div>
              </div>
            ))}
          </div>
          
          <Button variant="secondary" className="w-full">
            Add Emergency Contact
          </Button>
        </div>
      </Card>

      {/* Quick Actions */}
      <Card>
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-white">Quick Actions</h3>
          
          <ButtonGroup variant="vertical">
            <Button
              variant="secondary"
              onClick={generateSummary}
              className="flex items-center justify-center space-x-2"
            >
              <Share2 className="h-4 w-4" />
              <span>Generate Interaction Summary</span>
            </Button>
            
            <Button
              variant="secondary"
              onClick={() => window.open('tel:911')}
              className="flex items-center justify-center space-x-2"
            >
              <Phone className="h-4 w-4" />
              <span>Call 911</span>
            </Button>
          </ButtonGroup>
        </div>
      </Card>
    </div>
  );
}
