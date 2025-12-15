import React, { useState, useEffect } from 'react';

const AnimatedCharacter = ({ isPasswordFocused, isEmailFocused, mousePosition }) => {
  const [blink, setBlink] = useState(false);
  const [bounce, setBounce] = useState(false);

  // Blinking animation
  useEffect(() => {
    const blinkInterval = setInterval(() => {
      setBlink(true);
      setTimeout(() => setBlink(false), 200);
    }, 3000 + Math.random() * 2000);

    return () => clearInterval(blinkInterval);
  }, []);

  // Bounce animation
  useEffect(() => {
    const bounceInterval = setInterval(() => {
      setBounce(true);
      setTimeout(() => setBounce(false), 600);
    }, 5000);

    return () => clearInterval(bounceInterval);
  }, []);

  // Calculate eye position based on mouse
  const getEyePosition = () => {
    if (isPasswordFocused) return { x: 0, y: 0 };
    if (isEmailFocused && mousePosition) {
      // Subtle eye movement
      const maxMove = 4;
      const x = Math.max(-maxMove, Math.min(maxMove, mousePosition.x / 50));
      const y = Math.max(-maxMove, Math.min(maxMove, mousePosition.y / 50));
      return { x, y };
    }
    return { x: 0, y: 0 };
  };

  const eyePosition = getEyePosition();

  return (
    <div className={`flex items-center justify-center h-full transition-transform duration-300 ${
      bounce ? 'animate-bounce' : ''
    }`}>
      <div className="relative">
        {/* Robot Body */}
        <div className="relative">
          {/* Head */}
          <div className="w-48 h-48 bg-gradient-to-br from-blue-100 to-blue-200 rounded-3xl shadow-lg relative border-4 border-blue-300">
            {/* Antenna */}
            <div className="absolute -top-8 left-1/2 -translate-x-1/2 w-2 h-8 bg-blue-300 rounded-full">
              <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-red-400 rounded-full animate-pulse" />
            </div>

            {/* Eyes Container */}
            <div className="absolute top-12 left-1/2 -translate-x-1/2 flex gap-8">
              {/* Left Eye */}
              <div className="relative w-12 h-12 bg-white rounded-full shadow-inner flex items-center justify-center">
                {isPasswordFocused ? (
                  // Closed eye when password focused
                  <div className="w-10 h-2 bg-blue-400 rounded-full" />
                ) : (
                  // Open eye with pupil
                  <div
                    className={`w-6 h-6 bg-blue-600 rounded-full transition-all duration-200 ${
                      blink ? 'scale-y-0' : 'scale-y-100'
                    }`}
                    style={{
                      transform: `translate(${eyePosition.x}px, ${eyePosition.y}px) scaleY(${
                        blink ? 0 : 1
                      })`
                    }}
                  >
                    <div className="w-2 h-2 bg-white rounded-full absolute top-1 left-1" />
                  </div>
                )}
              </div>

              {/* Right Eye */}
              <div className="relative w-12 h-12 bg-white rounded-full shadow-inner flex items-center justify-center">
                {isPasswordFocused ? (
                  // Closed eye when password focused
                  <div className="w-10 h-2 bg-blue-400 rounded-full" />
                ) : (
                  // Open eye with pupil
                  <div
                    className={`w-6 h-6 bg-blue-600 rounded-full transition-all duration-200 ${
                      blink ? 'scale-y-0' : 'scale-y-100'
                    }`}
                    style={{
                      transform: `translate(${eyePosition.x}px, ${eyePosition.y}px) scaleY(${
                        blink ? 0 : 1
                      })`
                    }}
                  >
                    <div className="w-2 h-2 bg-white rounded-full absolute top-1 left-1" />
                  </div>
                )}
              </div>
            </div>

            {/* Mouth */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
              {isPasswordFocused ? (
                // Surprised/concerned mouth
                <div className="w-8 h-8 border-4 border-blue-400 rounded-full" />
              ) : (
                // Happy smile
                <div className="w-16 h-8 border-b-4 border-blue-400 rounded-b-full" />
              )}
            </div>

            {/* Rosy Cheeks */}
            <div className="absolute top-20 left-4 w-6 h-6 bg-pink-200 rounded-full opacity-60" />
            <div className="absolute top-20 right-4 w-6 h-6 bg-pink-200 rounded-full opacity-60" />
          </div>

          {/* Hands covering eyes when password focused */}
          {isPasswordFocused && (
            <>
              <div className="absolute top-10 left-2 w-10 h-10 bg-blue-200 rounded-full border-2 border-blue-300 animate-slide-in-left" />
              <div className="absolute top-10 right-2 w-10 h-10 bg-blue-200 rounded-full border-2 border-blue-300 animate-slide-in-right" />
            </>
          )}

          {/* Body */}
          <div className="w-40 h-32 bg-gradient-to-br from-blue-100 to-blue-200 rounded-2xl mx-auto mt-2 border-4 border-blue-300 relative">
            {/* Control Panel */}
            <div className="absolute top-4 left-1/2 -translate-x-1/2 flex gap-2">
              <div className="w-3 h-3 bg-red-400 rounded-full animate-pulse" />
              <div className="w-3 h-3 bg-yellow-400 rounded-full" style={{ animationDelay: '0.2s' }} />
              <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse" style={{ animationDelay: '0.4s' }} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnimatedCharacter;
