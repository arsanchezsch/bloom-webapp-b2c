import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Mail, Lock, User } from "lucide-react";
import bloomLogo from "figma:asset/73a8a80abf64277705c5d856c147464ec33b1a04.png";

export type RegistrationMethod = "google" | "email";

export interface RegistrationData {
  method: RegistrationMethod;
  fullName?: string;
  email?: string;
  password?: string;
}

interface RegistrationScreenProps {
  onComplete: (data: RegistrationData) => void;
}

export function RegistrationScreen({ onComplete }: RegistrationScreenProps) {
  const [selectedMethod, setSelectedMethod] = useState<RegistrationMethod | null>(
    null
  );
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleGoogle = () => {
    setSelectedMethod("google");
    onComplete({ method: "google" });
  };

  const handleEmailStart = () => {
    setSelectedMethod("email");
  };

  const handleEmailContinue = () => {
    if (!fullName || !email || !password) return;
    onComplete({
      method: "email",
      fullName,
      email,
      password,
    });
  };

  const isEmailValid = Boolean(fullName && email && password);

  return (
    <div className="min-h-screen bg-[#F5F5F5] flex flex-col">
      <div className="bg-white border-b border-[#E5E5E5] px-8 py-6">
        <div className="max-w-5xl mx-auto flex items-start justify-between">
          <div>
            <h1
              className="text-[#18212D] font-['Manrope',sans-serif]"
              style={{ fontSize: "32px", lineHeight: "40px" }}
            >
              Create your Bloom account
            </h1>
            <p className="text-[#6B7280] mt-2 font-['Manrope',sans-serif]">
              Start with a quick registration and personalize your skin journey.
            </p>
          </div>
          <img src={bloomLogo} alt="Bloom" className="h-12" />
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-xl bg-white rounded-2xl border border-[#E5E5E5] p-8 shadow-sm">
          <div className="space-y-4">
            <Button
              onClick={handleGoogle}
              className="w-full h-12 bg-white text-[#18212D] border border-[#E5E5E5] hover:bg-[#F5F5F5] rounded-xl font-['Manrope',sans-serif]"
            >
              Continue with Google
            </Button>
            <Button
              onClick={handleEmailStart}
              className="w-full h-12 bg-gradient-to-r from-[#FF6B4A] to-[#FFA94D] hover:opacity-90 text-white rounded-xl font-['Manrope',sans-serif]"
            >
              Continue with Email
            </Button>

            <p className="text-xs text-[#6B7280] text-center font-['Manrope',sans-serif]">
              By continuing, you agree to the Terms and Privacy Policy.
            </p>
          </div>

          {selectedMethod === "email" && (
            <div className="mt-8 space-y-4">
              <div className="space-y-2">
                <label className="block text-sm text-[#6B7280] font-['Manrope',sans-serif]">
                  Full name
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-[#9CA3AF] absolute left-3 top-1/2 -translate-y-1/2" />
                  <Input
                    type="text"
                    placeholder="Your name"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="h-12 pl-9 bg-white border border-[#E5E5E5] focus:border-[#FF6B4A] rounded-xl px-4 placeholder:text-[#9CA3AF] text-[#18212D]"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-sm text-[#6B7280] font-['Manrope',sans-serif]">
                  Email
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-[#9CA3AF] absolute left-3 top-1/2 -translate-y-1/2" />
                  <Input
                    type="email"
                    placeholder="you@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="h-12 pl-9 bg-white border border-[#E5E5E5] focus:border-[#FF6B4A] rounded-xl px-4 placeholder:text-[#9CA3AF] text-[#18212D]"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-sm text-[#6B7280] font-['Manrope',sans-serif]">
                  Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-[#9CA3AF] absolute left-3 top-1/2 -translate-y-1/2" />
                  <Input
                    type="password"
                    placeholder="Create a password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="h-12 pl-9 bg-white border border-[#E5E5E5] focus:border-[#FF6B4A] rounded-xl px-4 placeholder:text-[#9CA3AF] text-[#18212D]"
                  />
                </div>
              </div>

              <Button
                onClick={handleEmailContinue}
                disabled={!isEmailValid}
                className="w-full h-12 bg-gradient-to-r from-[#FF6B4A] to-[#FFA94D] hover:opacity-90 text-white rounded-xl font-['Manrope',sans-serif] disabled:opacity-60"
              >
                Create account
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
