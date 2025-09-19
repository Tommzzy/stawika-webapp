"use client";

import React, { useEffect, useState, useRef, KeyboardEvent } from "react";
import { useApp } from "./ModernStawikaApp";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { Shield, CheckCircle, Eye, EyeOff } from "lucide-react";
import StawikaLogo from "./StawikaLogo";

export default function ModernPinSetup() {
  const { completePinSetup } = useApp();
  const [pin, setPin] = useState<string[]>(["", "", "", ""]);
  const [confirmPin, setConfirmPin] = useState<string[]>(["", "", "", ""]);
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [showPin, setShowPin] = useState<boolean>(false);
  const [error, setError] = useState<string>("");

  
  const pinRefs = useRef<Array<HTMLInputElement | null>>(Array(4).fill(null));
  const confirmPinRefs = useRef<Array<HTMLInputElement | null>>(Array(4).fill(null));

  
  useEffect(() => {
    if (currentStep === 1) {
      // small delay to ensure DOM is ready
      setTimeout(() => pinRefs.current[0]?.focus(), 0);
    } else if (currentStep === 2) {
      setTimeout(() => confirmPinRefs.current[0]?.focus(), 0);
    }
  }, [currentStep]);

 
  const focusIndex = (refs: Array<HTMLInputElement | null>, idx: number) => {
    const safeIdx = Math.max(0, Math.min(3, idx));
    setTimeout(() => refs[safeIdx]?.focus(), 0);
  };

  const handleInputChange = (raw: string, index: number, isConfirm = false) => {
    
    const digit = raw.replace(/\D/g, "").charAt(0) ?? "";
    const setState = isConfirm ? setConfirmPin : setPin;
    const refs = isConfirm ? confirmPinRefs.current : pinRefs.current;
    const current = isConfirm ? [...confirmPin] : [...pin];

   
    if (!digit) {
      current[index] = "";
      setState(current);
      return;
    }

    current[index] = digit;
    setState(current);

    
    if (index < 3) {
      focusIndex(refs, index + 1);
    } else {
      
      if (!isConfirm) {
        setTimeout(() => {
          setCurrentStep(2);
          confirmPinRefs.current[0]?.focus();
        }, 100);
      }
    }
  };

  const handleKeyDown = (
    e: KeyboardEvent<HTMLInputElement>,
    index: number,
    isConfirm = false
  ) => {
    const refs = isConfirm ? confirmPinRefs.current : pinRefs.current;
    const current = isConfirm ? [...confirmPin] : [...pin];

    if (e.key === "Backspace") {
      e.preventDefault();
      
      if (current[index]) {
        current[index] = "";
        if (isConfirm) setConfirmPin(current);
        else setPin(current);
        
        focusIndex(refs, index);
        return;
      }

      
      if (index > 0) {
        current[index - 1] = "";
        if (isConfirm) setConfirmPin(current);
        else setPin(current);
        focusIndex(refs, index - 1);
      }
      return;
    }

    
    if (e.key === "ArrowLeft" && index > 0) {
      e.preventDefault();
      focusIndex(refs, index - 1);
      return;
    }
    if (e.key === "ArrowRight" && index < 3) {
      e.preventDefault();
      focusIndex(refs, index + 1);
      return;
    }

    
  };

  const handlePaste = (
    e: React.ClipboardEvent<HTMLInputElement>,
    index: number,
    isConfirm = false
  ) => {
    e.preventDefault();
    const text = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 4);
    if (!text) return;

    const setState = isConfirm ? setConfirmPin : setPin;
    const refs = isConfirm ? confirmPinRefs.current : pinRefs.current;
    const current = isConfirm ? [...confirmPin] : [...pin];

    
    for (let i = 0; i < text.length && index + i < 4; i++) {
      current[index + i] = text[i];
    }
    setState(current);

    
    const nextIndex = Math.min(3, index + text.length);
    focusIndex(refs, nextIndex);

    
    if (!isConfirm && current.join("").length === 4) {
      setTimeout(() => {
        setCurrentStep(2);
        confirmPinRefs.current[0]?.focus();
      }, 100);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    const finalPin = pin.join("");
    const finalConfirmPin = confirmPin.join("");

    if (finalPin.length !== 4) {
      setError("PIN must be exactly 4 digits.");
      return;
    }

    if (finalPin !== finalConfirmPin) {
      setError("PINs do not match. Please try again.");
      setCurrentStep(1);
      setPin(["", "", "", ""]);
      setConfirmPin(["", "", "", ""]);
      setTimeout(() => pinRefs.current[0]?.focus(), 100);
      return;
    }

    completePinSetup();
  };

  const PinInput = ({ index, isConfirm = false }: { index: number; isConfirm?: boolean }) => {
    const refs = isConfirm ? confirmPinRefs.current : pinRefs.current;
    const value = isConfirm ? confirmPin[index] : pin[index];

    return (
      <input
        aria-label={isConfirm ? `Confirm PIN digit ${index + 1}` : `PIN digit ${index + 1}`}
        ref={(el) => {
          refs[index] = el;
        }}
        type={showPin ? "text" : "password"}
        inputMode="numeric"
        pattern="\d*"
        value={value}
        onChange={(e) => handleInputChange(e.target.value, index, isConfirm)}
        onKeyDown={(e) => handleKeyDown(e, index, isConfirm)}
        onPaste={(e) => handlePaste(e, index, isConfirm)}
        maxLength={1}
        
        autoFocus={index === 0 && !isConfirm}
        onFocus={(e) => {
          
          try {
            (e.target as HTMLInputElement).select();
          } catch {
            /* ignore */
          }
        }}
        className="w-16 h-16 text-2xl font-bold text-center rounded-2xl border-2 border-gray-200 focus:border-accent focus:ring-4 focus:ring-accent/20 bg-white/80 backdrop-blur-sm transition-all duration-300 hover:shadow-lg"
      />
    );
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 glow-effect floating-animation">
            <StawikaLogo size="lg" showText={false} />
          </div>
          <h1 className="text-3xl font-bold gradient-text mb-2">Secure Your Account</h1>
          <p className="text-muted-foreground">Create a 4-digit PIN for secure access</p>
        </div>
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-primary">Step 2 of 3</span>
            <span className="text-sm text-muted-foreground">PIN Setup</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div className="bg-gradient-to-r from-accent to-orange-600 h-2 rounded-full transition-all duration-300 w-2/3"></div>
          </div>
        </div>
        <Card className="glass-card border-0 shadow-2xl">
          <CardContent className="p-8">
            <form onSubmit={handleSubmit} className="space-y-8">
              {currentStep === 1 && (
                <div className="space-y-6 animate-in fade-in-50">
                  <div className="text-center">
                    <h3 className="text-xl font-semibold text-primary mb-2">Create Your PIN</h3>
                    <p className="text-muted-foreground">Choose a secure 4-digit PIN</p>
                  </div>
                  <div className="flex justify-center space-x-4">
                    {[0, 1, 2, 3].map((i) => (
                      <PinInput key={`pin-${i}`} index={i} />
                    ))}
                  </div>
                </div>
              )}

              {currentStep === 2 && (
                <div className="space-y-6 animate-in fade-in-50">
                  <div className="text-center">
                    <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <CheckCircle className="w-6 h-6 text-green-600" />
                    </div>
                    <h3 className="text-xl font-semibold text-primary mb-2">Confirm Your PIN</h3>
                    <p className="text-muted-foreground">Re-enter your PIN to confirm</p>
                  </div>
                  <div className="flex justify-center space-x-4">
                    {[0, 1, 2, 3].map((i) => (
                      <PinInput key={`confirm-${i}`} index={i} isConfirm />
                    ))}
                  </div>

                  <Button
                    type="submit"
                    className="w-full h-12 text-lg font-semibold bg-gradient-to-r from-accent to-orange-600 hover:from-orange-600 hover:to-accent transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl glow-effect"
                    disabled={confirmPin.join("").length !== 4}
                  >
                    Complete Setup
                    <Shield className="ml-2 h-5 w-5" />
                  </Button>
                </div>
              )}

              {error && (
                <div className="text-center text-red-600 text-sm bg-red-50 p-3 rounded-lg border border-red-200">
                  {error}
                </div>
              )}

              <div className="flex items-center justify-center space-x-2">
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowPin(!showPin)}
                  className="text-accent hover:text-accent/80"
                >
                  {showPin ? <EyeOff className="w-4 h-4 mr-2" /> : <Eye className="w-4 h-4 mr-2" />}
                  {showPin ? "Hide PIN" : "Show PIN"}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
