import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Shield, Mail, Lock, ArrowLeft, ArrowRight, RefreshCw, CheckCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import axiosInstance from "@/lib/api/axios";
import { AUTH_ENDPOINTS } from "@/lib/api/constants";

type Step = 'email' | 'otp' | 'reset' | 'success';

const ForgotPassword = () => {
  const [step, setStep] = useState<Step>('email');
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [verificationToken, setVerificationToken] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [resendCooldown, setResendCooldown] = useState(0);
  
  const navigate = useNavigate();
  const location = useLocation();
  const { toast } = useToast();

  // Auto-fill email from login page if passed via state
  useEffect(() => {
    if (location.state?.email) {
      setEmail(location.state.email);
    }
  }, [location.state]);

  const handleSendOTP = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    try {
      await axiosInstance.post(AUTH_ENDPOINTS.FORGOT_PASSWORD_SEND_OTP, { email });
      setStep('otp');
      toast({
        title: "OTP Sent",
        description: "Verification code sent to your email",
      });
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.response?.data?.message || "Failed to send OTP",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleVerifyOTP = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    try {
      const response = await axiosInstance.post(AUTH_ENDPOINTS.FORGOT_PASSWORD_VERIFY_OTP, {
        email,
        otp
      });
      const token = response.data.data.verificationToken;
      setVerificationToken(token);
      
      console.log(`Password Reset Token for ${email}: ${token}`);
      
      setStep('reset');
      toast({
        title: "OTP Verified",
        description: "Please set your new password",
      });
    } catch (error: any) {
      toast({
        title: "Invalid OTP",
        description: error.response?.data?.message || "Please enter the correct OTP",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (newPassword !== confirmPassword) {
      toast({
        title: "Password Mismatch",
        description: "Passwords do not match",
        variant: "destructive",
      });
      return;
    }

    if (!verificationToken) {
      toast({
        title: "Error",
        description: "Verification token is missing. Please verify OTP again.",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    
    console.log('Sending password reset with token:', verificationToken);
    
    try {
      await axiosInstance.post(AUTH_ENDPOINTS.FORGOT_PASSWORD_RESET, {
        verificationToken,
        newPassword,
        confirmPassword
      });
      setStep('success');
      toast({
        title: "Password Reset Successful",
        description: "Your password has been updated",
      });
    } catch (error: any) {
      console.error('Password reset error:', error.response?.data);
      toast({
        title: "Reset Failed",
        description: error.response?.data?.message || "Failed to reset password",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleResendOTP = async () => {
    if (resendCooldown > 0) return;
    
    setIsLoading(true);
    try {
      await axiosInstance.post(AUTH_ENDPOINTS.FORGOT_PASSWORD_SEND_OTP, { email });
      
      setResendCooldown(60); // 60 second cooldown
      const timer = setInterval(() => {
        setResendCooldown(prev => {
          if (prev <= 1) {
            clearInterval(timer);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
      
      toast({
        title: "OTP Resent",
        description: "A new verification code has been sent to your email",
      });
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || "Failed to resend OTP";
      toast({
        title: "Resend Failed",
        description: errorMessage,
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const renderStepContent = () => {
    switch (step) {
      case 'email':
        return (
          <form onSubmit={handleSendOTP} className="space-y-6">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold mb-2">Forgot Password?</h2>
              <p className="text-sm text-muted-foreground">
                Enter your email address and we'll send you a verification code
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="email" className="text-sm font-medium">
                Email Address
              </Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  id="email"
                  type="email"
                  placeholder="admin@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-10 glass-card border-white/20 focus:border-primary"
                  required
                />
              </div>
            </div>

            <Button
              type="submit"
              className="w-full metallic-gradient hover:opacity-90 transition-opacity"
              disabled={isLoading}
            >
              {isLoading ? "Sending..." : (
                <>
                  Send Verification Code
                  <ArrowRight className="ml-2 w-4 h-4" />
                </>
              )}
            </Button>
          </form>
        );

      case 'otp':
        return (
          <form onSubmit={handleVerifyOTP} className="space-y-6">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold mb-2">Verify Your Email</h2>
              <p className="text-sm text-muted-foreground">
                Enter the 6-digit code sent to {email}
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="otp" className="text-sm font-medium">
                Verification Code
              </Label>
              <Input
                id="otp"
                type="text"
                placeholder="000000"
                value={otp}
                onChange={(e) => setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))}
                className="text-center text-2xl tracking-widest glass-card border-white/20 focus:border-primary"
                maxLength={6}
                required
              />
            </div>

            <div className="flex items-center justify-center gap-2 text-sm">
              <span className="text-muted-foreground">Didn't receive code?</span>
              <button
                type="button"
                onClick={handleResendOTP}
                disabled={resendCooldown > 0 || isLoading}
                className="text-primary hover:underline flex items-center gap-1 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <RefreshCw className="w-3 h-3" />
                {resendCooldown > 0 ? `Resend in ${resendCooldown}s` : "Resend OTP"}
              </button>
            </div>

            <Button
              type="submit"
              className="w-full metallic-gradient hover:opacity-90 transition-opacity"
              disabled={isLoading || otp.length !== 6}
            >
              {isLoading ? "Verifying..." : "Verify Code"}
            </Button>
          </form>
        );

      case 'reset':
        return (
          <form onSubmit={handleResetPassword} className="space-y-6">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold mb-2">Set New Password</h2>
              <p className="text-sm text-muted-foreground">
                Create a strong password for your account
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="newPassword" className="text-sm font-medium">
                New Password
              </Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  id="newPassword"
                  type="password"
                  placeholder="••••••••"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="pl-10 glass-card border-white/20 focus:border-primary"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="confirmPassword" className="text-sm font-medium">
                Confirm Password
              </Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  id="confirmPassword"
                  type="password"
                  placeholder="••••••••"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="pl-10 glass-card border-white/20 focus:border-primary"
                  required
                />
              </div>
            </div>

            <Button
              type="submit"
              className="w-full metallic-gradient hover:opacity-90 transition-opacity"
              disabled={isLoading}
            >
              {isLoading ? "Updating..." : "Update Password"}
            </Button>
          </form>
        );

      case 'success':
        return (
          <div className="text-center space-y-6">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-500/10 mb-4">
              <CheckCircle className="w-8 h-8 text-green-500" />
            </div>
            <div>
              <h2 className="text-2xl font-bold mb-2">Password Updated!</h2>
              <p className="text-sm text-muted-foreground">
                Your password has been successfully updated. You can now login with your new password.
              </p>
            </div>
            <Button
              onClick={() => navigate("/")}
              className="w-full metallic-gradient hover:opacity-90 transition-opacity"
            >
              Back to Login
            </Button>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-secondary to-background">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/20 rounded-full blur-3xl animate-pulse delay-700" />
        </div>
      </div>

      <div className="w-full max-w-md relative z-10">
        {/* Logo/Header */}
        <div className="text-center mb-8 shine-effect">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl glass-card mb-4">
            <Shield className="w-10 h-10 text-primary" />
          </div>
          <h1 className="text-4xl font-bold metallic-text mb-2">Admin Portal</h1>
          <p className="text-muted-foreground">Password Recovery</p>
        </div>

        {/* Form Card */}
        <div className="glass-card rounded-2xl p-8 shadow-2xl shine-effect">
          {renderStepContent()}

          {step !== 'success' && (
            <button
              type="button"
              onClick={() => step === 'email' ? navigate("/") : setStep('email')}
              className="w-full text-sm text-muted-foreground hover:text-foreground transition-colors mt-4 flex items-center justify-center gap-2"
            >
              <ArrowLeft className="w-3 h-3" />
              {step === 'email' ? 'Back to Login' : 'Back to Email'}
            </button>
          )}
        </div>

        <p className="text-center text-sm text-muted-foreground mt-6">
          Protected by advanced security protocols
        </p>
      </div>
    </div>
  );
};

export default ForgotPassword;