import React, { useState, useCallback, useEffect } from "react";
import { X, Eye, EyeOff, CheckCircle2, AlertCircle, Shield, Loader2 } from "lucide-react";

interface AuthModalProps {
  onClose: () => void;
  onAuthSuccess: () => void;
}

interface FormData {
  name: string;
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;
  professional: string;
}

interface ValidationErrors {
  [key: string]: string;
}

interface PasswordStrength {
  score: number;
  feedback: string[];
  color: string;
}

const AuthModal: React.FC<AuthModalProps> = ({ onClose, onAuthSuccess }) => {
  const [mode, setMode] = useState<"login" | "register" | "forgot" | "otp" | "success">("login");
  const [step, setStep] = useState(0);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [isLoading, setIsLoading] = useState(false);
  const [otpTimer, setOtpTimer] = useState(0);
  const [loginAttempts, setLoginAttempts] = useState(0);
  const [isLocked, setIsLocked] = useState(false);
  
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    professional: "",
  });
  
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [touched, setTouched] = useState<{ [key: string]: boolean }>({});

  // Email validation regex
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  
  // Phone validation regex (international format)
  const phoneRegex = /^\+?[\d\s\-\(\)]{10,}$/;
  
  // Password strength checker
  const checkPasswordStrength = useCallback((password: string): PasswordStrength => {
    let score = 0;
    const feedback: string[] = [];
    
    if (password.length >= 8) score += 1;
    else feedback.push("At least 8 characters");
    
    if (/[a-z]/.test(password)) score += 1;
    else feedback.push("One lowercase letter");
    
    if (/[A-Z]/.test(password)) score += 1;
    else feedback.push("One uppercase letter");
    
    if (/\d/.test(password)) score += 1;
    else feedback.push("One number");
    
    if (/[!@#$%^&*(),.?":{}|<>]/.test(password)) score += 1;
    else feedback.push("One special character");
    
    // Check for common weak patterns
    if (password.toLowerCase().includes('password') || 
        password.toLowerCase().includes('123456') ||
        /(.)\1{2,}/.test(password)) {
      score = Math.max(0, score - 2);
      feedback.push("Avoid common patterns");
    }
    
    const colors = ['bg-red-500', 'bg-orange-500', 'bg-yellow-500', 'bg-blue-500', 'bg-green-500'];
    return {
      score,
      feedback,
      color: colors[Math.min(score, 4)]
    };
  }, []);

  const passwordStrength = checkPasswordStrength(formData.password);

  // Real-time validation
  const validateField = useCallback((name: string, value: string): string => {
    switch (name) {
      case 'name':
        if (!value.trim()) return "Name is required";
        if (value.trim().length < 2) return "Name must be at least 2 characters";
        if (!/^[a-zA-Z\s]+$/.test(value)) return "Name can only contain letters and spaces";
        return "";
        
      case 'email':
        if (!value.trim()) return "Email is required";
        if (!emailRegex.test(value)) return "Please enter a valid email address";
        return "";
        
      case 'phone':
        if (!value.trim()) return "Phone number is required";
        if (!phoneRegex.test(value)) return "Please enter a valid phone number";
        return "";
        
      case 'password':
        if (!value) return "Password is required";
        if (passwordStrength.score < 3) return "Password is too weak";
        return "";
        
      case 'confirmPassword':
        if (!value) return "Please confirm your password";
        if (value !== formData.password) return "Passwords do not match";
        return "";
        
      case 'professional':
        if (!value) return "Please select your profession";
        return "";
        
      default:
        return "";
    }
  }, [formData.password, passwordStrength.score]);

  // Handle input changes with real-time validation
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    
    // Sanitize input
    let sanitizedValue = value;
    if (name === 'name') {
      sanitizedValue = value.replace(/[^a-zA-Z\s]/g, '');
    } else if (name === 'phone') {
      sanitizedValue = value.replace(/[^\d\+\-\(\)\s]/g, '');
    }
    
    setFormData(prev => ({ ...prev, [name]: sanitizedValue }));
    
    // Validate if field has been touched
    if (touched[name]) {
      const error = validateField(name, sanitizedValue);
      setErrors(prev => ({ ...prev, [name]: error }));
    }
  };

  const handleBlur = (name: string) => {
    setTouched(prev => ({ ...prev, [name]: true }));
    const error = validateField(name, formData[name as keyof FormData]);
    setErrors(prev => ({ ...prev, [name]: error }));
  };

  // OTP Timer effect
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (otpTimer > 0) {
      interval = setInterval(() => {
        setOtpTimer(prev => prev - 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [otpTimer]);

  // Account lockout effect
  useEffect(() => {
    if (loginAttempts >= 5) {
      setIsLocked(true);
      setTimeout(() => {
        setIsLocked(false);
        setLoginAttempts(0);
      }, 300000); // 5 minutes lockout
    }
  }, [loginAttempts]);

  const handleOtpChange = (index: number, value: string) => {
    if (/^[0-9]?$/.test(value)) {
      const newOtp = [...otp];
      newOtp[index] = value;
      setOtp(newOtp);

      // Auto move to next input
      if (value && index < otp.length - 1) {
        const next = document.getElementById(`otp-${index + 1}`);
        if (next) (next as HTMLInputElement).focus();
      }
    }
  };

  const validateForm = (): boolean => {
    const newErrors: ValidationErrors = {};
    
    if (mode === "login") {
      newErrors.email = validateField('email', formData.email);
      newErrors.password = formData.password ? "" : "Password is required";
    } else if (mode === "register") {
      if (step === 0) {
        newErrors.name = validateField('name', formData.name);
        newErrors.email = validateField('email', formData.email);
        newErrors.phone = validateField('phone', formData.phone);
        newErrors.professional = validateField('professional', formData.professional);
      } else if (step === 1) {
        newErrors.password = validateField('password', formData.password);
        newErrors.confirmPassword = validateField('confirmPassword', formData.confirmPassword);
      }
    } else if (mode === "forgot") {
      newErrors.email = validateField('email', formData.email);
    }
    
    // Remove empty errors
    Object.keys(newErrors).forEach(key => {
      if (!newErrors[key]) delete newErrors[key];
    });
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const simulateApiCall = (duration: number = 2000): Promise<void> => {
    return new Promise(resolve => setTimeout(resolve, duration));
  };

  const handleNext = async () => {
    if (isLocked) {
      setErrors({ general: "Account temporarily locked. Please try again later." });
      return;
    }

    if (!validateForm()) return;
    
    setIsLoading(true);
    setErrors({});

    try {
      await simulateApiCall();
      
      if (mode === "login") {
        // Simulate login validation
        if (formData.email === "test@example.com" && formData.password === "Test123!") {
          setMode("success");
          setTimeout(() => onAuthSuccess(), 2000);
        } else {
          setLoginAttempts(prev => prev + 1);
          setErrors({ 
            general: `Invalid credentials. ${5 - loginAttempts - 1} attempts remaining.` 
          });
        }
      } else if (mode === "register" && step === 0) {
        setStep(1);
      } else if (mode === "register" && step === 1) {
        setMode("otp");
        setOtpTimer(60);
      } else if (mode === "forgot") {
        setMode("otp");
        setOtpTimer(60);
      } else if (mode === "otp") {
        const otpCode = otp.join("");
        if (otpCode.length === 6 && otpCode === "123456") {
          setMode("success");
          setTimeout(() => onAuthSuccess(), 2000);
        } else {
          setErrors({ general: "Invalid OTP. Please try again." });
          setOtp(["", "", "", "", "", ""]);
        }
      }
    } catch (error) {
      setErrors({ general: "Something went wrong. Please try again." });
    } finally {
      setIsLoading(false);
    }
  };

  const resendOtp = async () => {
    setIsLoading(true);
    await simulateApiCall(1000);
    setOtpTimer(60);
    setIsLoading(false);
  };

  const resetForm = () => {
    setFormData({
      name: "", email: "", phone: "", password: "", confirmPassword: "", professional: ""
    });
    setErrors({});
    setTouched({});
    setStep(0);
    setOtp(["", "", "", "", "", ""]);
    setLoginAttempts(0);
  };

  const switchMode = (newMode: "login" | "register") => {
    setMode(newMode);
    resetForm();
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-8 max-w-md w-full border border-slate-700 shadow-2xl relative">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-2">
            <Shield className="h-6 w-6 text-purple-400" />
            <h2 className="text-xl font-bold text-white">
              {mode === "login" && "Secure Login"}
              {mode === "register" && (step === 0 ? "Create Account" : "Set Password")}
              {mode === "forgot" && "Reset Password"}
              {mode === "otp" && "Verify Identity"}
              {mode === "success" && "Welcome! 🎉"}
            </h2>
          </div>
          <button 
            onClick={onClose} 
            className="p-2 hover:bg-slate-700 rounded-lg transition-colors"
          >
            <X className="h-5 w-5 text-slate-400" />
          </button>
        </div>

        {/* Global Error */}
        {errors.general && (
          <div className="mb-4 p-3 bg-red-900/50 border border-red-500 rounded-lg flex items-center space-x-2">
            <AlertCircle className="h-5 w-5 text-red-400 flex-shrink-0" />
            <span className="text-red-300 text-sm">{errors.general}</span>
          </div>
        )}

        {/* Account Lockout Warning */}
        {loginAttempts >= 3 && !isLocked && (
          <div className="mb-4 p-3 bg-yellow-900/50 border border-yellow-500 rounded-lg">
            <p className="text-yellow-300 text-sm">
              ⚠️ Warning: {5 - loginAttempts} attempts remaining before account lockout
            </p>
          </div>
        )}

        {/* Login Form */}
        {mode === "login" && (
          <div className="space-y-4">
            <div>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                onBlur={() => handleBlur('email')}
                placeholder="Email address"
                className={`w-full p-3 rounded-lg bg-slate-800 border ${errors.email ? 'border-red-500' : 'border-slate-700'} text-white placeholder-slate-400 focus:outline-none focus:border-purple-500 transition-colors`}
                disabled={isLocked}
              />
              {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
            </div>

            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={formData.password}
                onChange={handleInputChange}
                onBlur={() => handleBlur('password')}
                placeholder="Password"
                className={`w-full p-3 pr-12 rounded-lg bg-slate-800 border ${errors.password ? 'border-red-500' : 'border-slate-700'} text-white placeholder-slate-400 focus:outline-none focus:border-purple-500 transition-colors`}
                disabled={isLocked}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-3 hover:text-white transition-colors"
                disabled={isLocked}
              >
                {showPassword ? <EyeOff className="h-5 w-5 text-slate-400" /> : <Eye className="h-5 w-5 text-slate-400" />}
              </button>
              {errors.password && <p className="text-red-400 text-xs mt-1">{errors.password}</p>}
            </div>

            <button
              onClick={() => setMode("forgot")}
              className="text-purple-400 hover:text-purple-300 text-sm transition-colors"
            >
              Forgot password?
            </button>
          </div>
        )}

        {/* Register Form - Step 1 */}
        {mode === "register" && step === 0 && (
          <div className="space-y-4">
            <div>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                onBlur={() => handleBlur('name')}
                placeholder="Full Name"
                className={`w-full p-3 rounded-lg bg-slate-800 border ${errors.name ? 'border-red-500' : 'border-slate-700'} text-white placeholder-slate-400 focus:outline-none focus:border-purple-500 transition-colors`}
              />
              {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name}</p>}
            </div>

            <div>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                onBlur={() => handleBlur('email')}
                placeholder="Email address"
                className={`w-full p-3 rounded-lg bg-slate-800 border ${errors.email ? 'border-red-500' : 'border-slate-700'} text-white placeholder-slate-400 focus:outline-none focus:border-purple-500 transition-colors`}
              />
              {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
            </div>

            <div>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                onBlur={() => handleBlur('phone')}
                placeholder="Phone Number (+1234567890)"
                className={`w-full p-3 rounded-lg bg-slate-800 border ${errors.phone ? 'border-red-500' : 'border-slate-700'} text-white placeholder-slate-400 focus:outline-none focus:border-purple-500 transition-colors`}
              />
              {errors.phone && <p className="text-red-400 text-xs mt-1">{errors.phone}</p>}
            </div>

            <div>
              <label className="text-slate-300 text-sm block mb-2">Profession *</label>
              <select
                name="professional"
                value={formData.professional}
                onChange={handleInputChange}
                onBlur={() => handleBlur('professional')}
                className={`w-full p-3 rounded-lg bg-slate-800 border ${errors.professional ? 'border-red-500' : 'border-slate-700'} text-white focus:outline-none focus:border-purple-500 transition-colors`}
              >
                <option value="">Select your profession</option>
                <option value="filmmaker">Filmmaker</option>
                <option value="writer">Writer</option>
                <option value="animator">Animator</option>
                <option value="content_creator">Content Creator</option>
                <option value="student">Student</option>
                <option value="other">Other</option>
              </select>
              {errors.professional && <p className="text-red-400 text-xs mt-1">{errors.professional}</p>}
            </div>
          </div>
        )}

        {/* Register Form - Step 2 */}
        {mode === "register" && step === 1 && (
          <div className="space-y-4">
            <div>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  onBlur={() => handleBlur('password')}
                  placeholder="Create Password"
                  className={`w-full p-3 pr-12 rounded-lg bg-slate-800 border ${errors.password ? 'border-red-500' : 'border-slate-700'} text-white placeholder-slate-400 focus:outline-none focus:border-purple-500 transition-colors`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-3 hover:text-white transition-colors"
                >
                  {showPassword ? <EyeOff className="h-5 w-5 text-slate-400" /> : <Eye className="h-5 w-5 text-slate-400" />}
                </button>
              </div>
              
              {/* Password Strength Indicator */}
              {formData.password && (
                <div className="mt-2">
                  <div className="flex items-center space-x-2 mb-2">
                    <div className="flex-1 h-2 bg-slate-700 rounded-full overflow-hidden">
                      <div 
                        className={`h-full ${passwordStrength.color} transition-all duration-300`}
                        style={{ width: `${(passwordStrength.score / 5) * 100}%` }}
                      />
                    </div>
                    <span className="text-xs text-slate-400">
                      {passwordStrength.score < 2 ? 'Weak' : 
                       passwordStrength.score < 4 ? 'Good' : 'Strong'}
                    </span>
                  </div>
                  {passwordStrength.feedback.length > 0 && (
                    <div className="text-xs text-slate-400">
                      Missing: {passwordStrength.feedback.join(', ')}
                    </div>
                  )}
                </div>
              )}
              {errors.password && <p className="text-red-400 text-xs mt-1">{errors.password}</p>}
            </div>

            <div className="relative">
              <input
                type={showConfirmPassword ? "text" : "password"}
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleInputChange}
                onBlur={() => handleBlur('confirmPassword')}
                placeholder="Confirm Password"
                className={`w-full p-3 pr-12 rounded-lg bg-slate-800 border ${
                  errors.confirmPassword ? 'border-red-500' : 
                  formData.confirmPassword && formData.password === formData.confirmPassword ? 'border-green-500' : 'border-slate-700'
                } text-white placeholder-slate-400 focus:outline-none focus:border-purple-500 transition-colors`}
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-3 top-3 hover:text-white transition-colors"
              >
                {showConfirmPassword ? <EyeOff className="h-5 w-5 text-slate-400" /> : <Eye className="h-5 w-5 text-slate-400" />}
              </button>
              
              {formData.confirmPassword && formData.password === formData.confirmPassword && (
                <div className="absolute right-10 top-3">
                  <CheckCircle2 className="h-5 w-5 text-green-400" />
                </div>
              )}
              {errors.confirmPassword && <p className="text-red-400 text-xs mt-1">{errors.confirmPassword}</p>}
            </div>
          </div>
        )}

        {/* Forgot Password */}
        {mode === "forgot" && (
          <div className="space-y-4">
            <div>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                onBlur={() => handleBlur('email')}
                placeholder="Enter your email address"
                className={`w-full p-3 rounded-lg bg-slate-800 border ${errors.email ? 'border-red-500' : 'border-slate-700'} text-white placeholder-slate-400 focus:outline-none focus:border-purple-500 transition-colors`}
              />
              {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
            </div>
            <p className="text-slate-400 text-sm">
              We'll send a 6-digit verification code to your email
            </p>
          </div>
        )}

        {/* OTP Verification */}
        {mode === "otp" && (
          <div className="space-y-4">
            <p className="text-slate-300 text-center mb-4">
              Enter the 6-digit code sent to your email
            </p>
            <div className="flex justify-center space-x-2">
              {otp.map((digit, i) => (
                <input
                  key={i}
                  id={`otp-${i}`}
                  type="text"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleOtpChange(i, e.target.value)}
                  className="w-12 h-12 text-center text-xl font-bold rounded-lg bg-slate-800 border border-slate-700 text-white focus:outline-none focus:border-purple-500 transition-colors"
                />
              ))}
            </div>
            
            {otpTimer > 0 ? (
              <p className="text-slate-400 text-center text-sm">
                Resend code in {otpTimer}s
              </p>
            ) : (
              <button
                onClick={resendOtp}
                disabled={isLoading}
                className="text-purple-400 hover:text-purple-300 text-sm block mx-auto transition-colors"
              >
                {isLoading ? "Sending..." : "Resend Code"}
              </button>
            )}
          </div>
        )}

        {/* Success */}
        {mode === "success" && (
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <CheckCircle2 className="h-16 w-16 text-green-400 animate-pulse" />
            <h3 className="text-2xl font-bold text-white">Success!</h3>
            <p className="text-slate-300">
              {step === 1 ? "Account created successfully!" : "Authentication completed!"}
            </p>
            <div className="flex items-center space-x-2 text-sm text-slate-400">
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Redirecting...</span>
            </div>
          </div>
        )}

        {/* Action Buttons */}
        {mode !== "success" && (
          <div className="flex items-center justify-between mt-6 space-x-3">
            {mode === "register" && step === 1 && (
              <button 
                onClick={() => setStep(0)} 
                className="px-4 py-2 bg-slate-700 hover:bg-slate-600 rounded-lg text-white transition-colors"
                disabled={isLoading}
              >
                Back
              </button>
            )}
            
            <button
              onClick={handleNext}
              disabled={isLoading || isLocked || (mode === "otp" && otp.join("").length !== 6)}
              className="flex-1 px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 rounded-lg text-white font-semibold disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center space-x-2"
            >
              {isLoading && <Loader2 className="h-4 w-4 animate-spin" />}
              <span>
                {isLoading ? "Processing..." :
                 mode === "otp" ? "Verify Code" :
                 mode === "register" && step === 1 ? "Create Account" :
                 mode === "forgot" ? "Send Reset Code" :
                 mode === "login" ? "Sign In" : "Continue"}
              </span>
            </button>
          </div>
        )}

        {/* Mode Switcher */}
        {mode !== "success" && mode !== "otp" && (
          <div className="text-center mt-6 pt-6 border-t border-slate-700">
            {mode === "login" ? (
              <p className="text-slate-400 text-sm">
                Don't have an account?
                <button 
                  onClick={() => switchMode("register")} 
                  className="text-purple-400 hover:text-purple-300 font-medium ml-1 transition-colors"
                >
                  Sign up
                </button>
              </p>
            ) : mode === "register" ? (
              <p className="text-slate-400 text-sm">
                Already have an account?
                <button 
                  onClick={() => switchMode("login")} 
                  className="text-purple-400 hover:text-purple-300 font-medium ml-1 transition-colors"
                >
                  Sign in
                </button>
              </p>
            ) : (
              <button 
                onClick={() => switchMode("login")} 
                className="text-purple-400 hover:text-purple-300 text-sm transition-colors"
              >
                Back to login
              </button>
            )}
          </div>
        )}

        {/* Security Notice */}
        {mode === "register" && (
          <div className=" mt-4 p-3 bg-slate-800/50 rounded-lg">
            <p className="text-xs text-slate-400 text-center">
              🔒 Your data is encrypted and secure. We never store passwords in plain text.
            </p>
          </div>
        )}
      </div>
    </div>
  ); 
};

export default AuthModal;