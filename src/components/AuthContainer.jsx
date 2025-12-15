import React, { useState } from 'react';
import LoginForm from './LoginForm';
import SignupForm from './SignupForm';
import AnimatedCharacter from './AnimatedCharacter';
import { Toaster } from './ui/sonner';

const AuthContainer = () => {
  const [isSignup, setIsSignup] = useState(false);
  const [isPasswordFocused, setIsPasswordFocused] = useState(false);
  const [isEmailFocused, setIsEmailFocused] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    if (isEmailFocused) {
      const rect = e.currentTarget.getBoundingClientRect();
      setMousePosition({
        x: e.clientX - rect.left - rect.width / 2,
        y: e.clientY - rect.top - rect.height / 2,
      });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center p-4 overflow-hidden">
      <Toaster />
      
      <div className="w-full max-w-6xl bg-white rounded-3xl shadow-2xl overflow-hidden relative">
        <div className="grid lg:grid-cols-2 min-h-[600px]">
          {/* Character Side - slides based on view */}
          <div
            className={`bg-gradient-to-br from-blue-100 to-purple-100 p-8 flex items-center justify-center relative overflow-hidden transition-all duration-700 ease-in-out ${
              isSignup
                ? 'lg:order-2 lg:translate-x-0'
                : 'lg:order-1 lg:translate-x-0'
            }`}
          >
            {/* Decorative elements */}
            <div className="absolute top-10 left-10 w-20 h-20 bg-blue-200 rounded-full opacity-50 blur-xl" />
            <div className="absolute bottom-10 right-10 w-32 h-32 bg-purple-200 rounded-full opacity-50 blur-xl" />
            
            <div className="relative z-10">
              <AnimatedCharacter
                isPasswordFocused={isPasswordFocused}
                isEmailFocused={isEmailFocused}
                mousePosition={mousePosition}
              />
              
              {/* Character speech bubble */}
              <div className="mt-6 text-center">
                <div className="inline-block bg-white px-6 py-3 rounded-2xl shadow-lg relative">
                  <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-white rotate-45" />
                  <p className="text-gray-700 font-medium relative z-10">
                    {isPasswordFocused
                      ? "I can't see! 🙈"
                      : isEmailFocused
                      ? "I'm watching... 👀"
                      : isSignup
                      ? 'Welcome aboard! 🎉'
                      : 'Hello there! 👋'}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Form Side - slides based on view */}
          <div
            className={`bg-white p-8 flex items-center justify-center relative transition-all duration-700 ease-in-out ${
              isSignup
                ? 'lg:order-1 lg:translate-x-0'
                : 'lg:order-2 lg:translate-x-0'
            }`}
          >
            <div className="w-full relative">
              {/* Login Form */}
              <div
                className={`transition-all duration-500 ${
                  isSignup
                    ? 'opacity-0 absolute inset-0 pointer-events-none -translate-x-8'
                    : 'opacity-100 relative translate-x-0'
                }`}
              >
                <LoginForm
                  onSwitchToSignup={() => setIsSignup(true)}
                  onEmailFocus={setIsEmailFocused}
                  onPasswordFocus={setIsPasswordFocused}
                  onMouseMove={handleMouseMove}
                />
              </div>

              {/* Signup Form */}
              <div
                className={`transition-all duration-500 ${
                  isSignup
                    ? 'opacity-100 relative translate-x-0'
                    : 'opacity-0 absolute inset-0 pointer-events-none translate-x-8'
                }`}
              >
                <SignupForm
                  onSwitchToLogin={() => setIsSignup(false)}
                  onEmailFocus={setIsEmailFocused}
                  onPasswordFocus={setIsPasswordFocused}
                  onMouseMove={handleMouseMove}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthContainer;
