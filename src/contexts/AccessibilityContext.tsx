"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

interface AccessibilityState {
  highContrast: boolean;
  voiceOver: boolean;
  toggleHighContrast: () => void;
  toggleVoiceOver: () => void;
  speak: (text: string) => void;
}

const AccessibilityContext = createContext<AccessibilityState | undefined>(undefined);

export function AccessibilityProvider({ children }: { children: React.ReactNode }) {
  const [highContrast, setHighContrast] = useState(false);
  const [voiceOver, setVoiceOver] = useState(false);

  useEffect(() => {
    const savedHC = localStorage.getItem("a11y_hc") === "true";
    const savedVO = localStorage.getItem("a11y_vo") === "true";
    setHighContrast(savedHC);
    setVoiceOver(savedVO);
  }, []);

  useEffect(() => {
    if (highContrast) {
      document.documentElement.classList.add("high-contrast");
    } else {
      document.documentElement.classList.remove("high-contrast");
    }
    localStorage.setItem("a11y_hc", String(highContrast));
  }, [highContrast]);

  useEffect(() => {
    localStorage.setItem("a11y_vo", String(voiceOver));
  }, [voiceOver]);

  const toggleHighContrast = () => setHighContrast(prev => !prev);
  const toggleVoiceOver = () => setVoiceOver(prev => !prev);

  const speak = (text: string) => {
    if (!voiceOver || typeof window === "undefined" || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel(); // Stop any ongoing speech
    const utterance = new SpeechSynthesisUtterance(text);
    window.speechSynthesis.speak(utterance);
  };

  // Automatically speak content when mouse enters text elements if voiceOver is on
  useEffect(() => {
    if (!voiceOver) {
      window.speechSynthesis?.cancel();
      return;
    }

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      // Read text content of headers, paragraphs, buttons, links
      if (['H1', 'H2', 'H3', 'P', 'BUTTON', 'A', 'LI', 'SPAN'].includes(target.tagName)) {
        // Only read if it has direct text content to avoid reading whole containers
        let textToRead = "";
        if (target.childNodes.length > 0) {
           for (let i = 0; i < target.childNodes.length; i++) {
             if (target.childNodes[i].nodeType === Node.TEXT_NODE) {
               textToRead += target.childNodes[i].textContent + " ";
             }
           }
        }
        textToRead = textToRead.trim() || target.getAttribute("aria-label") || target.innerText;
        if (textToRead && textToRead.length > 0) {
          speak(textToRead);
        }
      }
    };

    document.addEventListener("mouseover", handleMouseOver);
    return () => {
      document.removeEventListener("mouseover", handleMouseOver);
      window.speechSynthesis?.cancel();
    };
  }, [voiceOver]);

  return (
    <AccessibilityContext.Provider value={{ highContrast, voiceOver, toggleHighContrast, toggleVoiceOver, speak }}>
      {children}
    </AccessibilityContext.Provider>
  );
}

export function useAccessibility() {
  const context = useContext(AccessibilityContext);
  if (context === undefined) {
    throw new Error("useAccessibility must be used within an AccessibilityProvider");
  }
  return context;
}
