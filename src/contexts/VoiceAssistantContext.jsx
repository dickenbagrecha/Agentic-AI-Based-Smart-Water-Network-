import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

const VoiceAssistantContext = createContext(null);

export const VoiceAssistantProvider = ({ children }) => {
  const [isListening, setIsListening] = useState(false);
  const [lastCommand, setLastCommand] = useState(null);
  const [feedbackMessage, setFeedbackMessage] = useState("");

  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  const recognition = SpeechRecognition ? new SpeechRecognition() : null;

  useEffect(() => {
    if (!recognition) return;
    
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = 'en-US';

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript.toLowerCase();
      console.log('Voice Command Received:', transcript);
      setLastCommand(transcript);
      parseCommand(transcript);
    };

    recognition.onerror = (event) => {
      console.error("Speech recognition error", event.error);
      setIsListening(false);
    };

    recognition.onend = () => {
      setIsListening(false);
    };
  }, [recognition]);

  const speakFeedback = (message) => {
    setFeedbackMessage(message);
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(message);
      window.speechSynthesis.speak(utterance);
    }
  };

  const parseCommand = (command) => {
    // Basic parsing logic
    if (command.includes('open valve 1')) {
      speakFeedback('Valve 1 opened successfully.');
      // Here we would ideally trigger an action or context update
    } else if (command.includes('close valve 2')) {
      speakFeedback('Valve 2 closed successfully.');
    } else if (command.includes('start irrigation')) {
      speakFeedback('Irrigation started.');
    } else if (command.includes('stop pump')) {
      speakFeedback('Pump stopped.');
    } else if (command.includes('show alerts')) {
      speakFeedback('Navigating to alerts.');
      // Needs navigation context to actually route
    } else {
      speakFeedback('Command not recognized. Please try again.');
    }
  };

  const toggleListening = useCallback(() => {
    if (!recognition) {
      alert("Your browser does not support Speech Recognition.");
      return;
    }
    
    if (isListening) {
      recognition.stop();
      setIsListening(false);
    } else {
      try {
        recognition.start();
        setIsListening(true);
      } catch (e) {
        console.error("Recognition already started or error:", e);
      }
    }
  }, [isListening, recognition]);

  return (
    <VoiceAssistantContext.Provider value={{ isListening, toggleListening, lastCommand, feedbackMessage }}>
      {children}
    </VoiceAssistantContext.Provider>
  );
};

export const useVoiceAssistant = () => useContext(VoiceAssistantContext);
