
import { useState, useEffect } from "react";

const phrases = [
  "I'm a Software Developer",
  "I'm a Creative Designer",
  "I'm a React Native Developer",
];

function TypingText() {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);

  const currentPhrase = phrases[phraseIndex];

  useEffect(() => {
    const delay = charIndex < currentPhrase.length ? 80 : 1500;

    const timer = setTimeout(() => {
      if (charIndex < currentPhrase.length) {
        setCharIndex(charIndex + 1);
      } else {
        setPhraseIndex(
          (previousIndex) => (previousIndex + 1) % phrases.length
        );

        setCharIndex(0);
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [charIndex, currentPhrase]);
  
return (
  <h2 className="mb-5 text-3xl font-semibold text-white md:text-3xl">
    {currentPhrase.slice(0, charIndex)}

    <span className="ml-1 inline-block animate-pulse">|</span>
  </h2>
);


}

export default TypingText;
