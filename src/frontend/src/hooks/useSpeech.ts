import { useCallback } from 'react';

type LanguageCode = 'en' | 'hi' | 'gu';

const languageMap: Record<LanguageCode, string> = {
  en: 'en-US',
  hi: 'hi-IN',
  gu: 'gu-IN',
};

export function useSpeech() {
  const speak = useCallback((text: string, language: LanguageCode) => {
    if (!('speechSynthesis' in window)) {
      console.warn('Speech synthesis not supported');
      return;
    }

    // Cancel any ongoing speech
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = languageMap[language];
    utterance.rate = 0.9;
    utterance.pitch = 1.0;
    utterance.volume = 1.0;

    window.speechSynthesis.speak(utterance);
  }, []);

  return { speak };
}
