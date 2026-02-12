import { useMemo, useState } from "react";
import { Button } from "./ui/button";
import { Droplet, Target, Sparkles, Heart, User } from "lucide-react";
import bloomLogo from "figma:asset/73a8a80abf64277705c5d856c147464ec33b1a04.png";

export interface OnboardingData {
  gender: string;
  skinType: string;
  skinConcerns: string[];
  skinGoals: string[];
  sensitivity: string;
}

interface OnboardingScreenProps {
  onComplete: (data: OnboardingData) => void;
}

type StepId = "gender" | "skinType" | "concerns" | "goals" | "sensitivity";

const GENDER_OPTIONS = ["Male", "Female", "Prefer not to answer"];
const SKIN_TYPE_OPTIONS = ["Dry", "Oily", "Combination", "Sensitive", "Normal"];
const CONCERN_OPTIONS = [
  "Acne",
  "Dark spots",
  "Wrinkles",
  "Dullness",
  "Texture",
];
const GOAL_OPTIONS = [
  "Clearer, acne-free skin",
  "Prevent signs of aging",
  "Better hydration",
  "Healthy, glowing complexion",
  "Even skin tone",
  "Maintain current",
  "Other",
];
const SENSITIVITY_OPTIONS = [
  "Very sensitive",
  "Moderately sensitive",
  "Not very sensitive",
  "Not sensitive at all",
];

export function OnboardingScreen({ onComplete }: OnboardingScreenProps) {
  const steps: { id: StepId; title: string; subtitle?: string }[] = useMemo(
    () => [
      { id: "gender", title: "Tell us about yourself" },
      { id: "skinType", title: "What's your skin type?" },
      { id: "concerns", title: "What are your main skin concerns?" },
      { id: "goals", title: "What are your skincare goals?", subtitle: "Select all that apply" },
      { id: "sensitivity", title: "How sensitive is your skin?" },
    ],
    []
  );

  const [stepIndex, setStepIndex] = useState(0);
  const [direction, setDirection] = useState<"forward" | "back">("forward");
  const [gender, setGender] = useState("");
  const [skinType, setSkinType] = useState("");
  const [skinConcerns, setSkinConcerns] = useState<string[]>([]);
  const [skinGoals, setSkinGoals] = useState<string[]>([]);
  const [sensitivity, setSensitivity] = useState("");

  const step = steps[stepIndex];
  const progress = ((stepIndex + 1) / steps.length) * 100;

  const toggleMulti = (value: string, list: string[], setList: (v: string[]) => void) => {
    if (list.includes(value)) {
      setList(list.filter((item) => item !== value));
    } else {
      setList([...list, value]);
    }
  };

  const handleContinue = () => {
    if (stepIndex < steps.length - 1) {
      setDirection("forward");
      setStepIndex((prev) => prev + 1);
      return;
    }

    onComplete({
      gender,
      skinType,
      skinConcerns,
      skinGoals,
      sensitivity,
    });
  };

  const handleBack = () => {
    if (stepIndex > 0) {
      setDirection("back");
      setStepIndex((prev) => prev - 1);
    }
  };

  const isStepValid = () => {
    switch (step.id) {
      case "gender":
        return Boolean(gender);
      case "skinType":
        return Boolean(skinType);
      case "concerns":
        return skinConcerns.length > 0;
      case "goals":
        return skinGoals.length > 0;
      case "sensitivity":
        return Boolean(sensitivity);
      default:
        return false;
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F5F5] flex flex-col">
      <div className="bg-white border-b border-[#E5E5E5] px-8 py-6">
        <div className="max-w-4xl mx-auto flex items-start justify-between">
          <div>
            <p className="text-xs text-[#9CA3AF] font-['Manrope',sans-serif]">
              Question {stepIndex + 1} of {steps.length}
            </p>
            <div className="w-64 h-1.5 bg-[#F3F4F6] rounded-full mt-2">
              <div
                className="h-1.5 rounded-full bg-gradient-to-r from-[#FF6B4A] to-[#FFA94D] onboarding-progress"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
          <img src={bloomLogo} alt="Bloom" className="h-10" />
        </div>
      </div>

      <div className="flex-1 flex items-start justify-center px-6 py-10">
        <div className="w-full max-w-xl bg-white rounded-2xl border border-[#E5E5E5] p-8 shadow-sm">
          <div
            key={step.id}
            className={`onboarding-step onboarding-step--${direction}`}
          >
            <div className="flex flex-col items-center text-center">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#FF6B4A] to-[#FFA94D] flex items-center justify-center mb-4">
                {step.id === "gender" && <User className="w-6 h-6 text-white" />}
                {step.id === "skinType" && <Droplet className="w-6 h-6 text-white" />}
                {step.id === "concerns" && <Target className="w-6 h-6 text-white" />}
                {step.id === "goals" && <Sparkles className="w-6 h-6 text-white" />}
                {step.id === "sensitivity" && <Heart className="w-6 h-6 text-white" />}
              </div>
              <h2
                className="text-[#FF6B4A] font-['Manrope',sans-serif]"
                style={{ fontSize: "22px", lineHeight: "30px" }}
              >
                {step.title}
              </h2>
              {step.subtitle && (
                <p className="text-sm text-[#6B7280] mt-1 font-['Manrope',sans-serif]">
                  {step.subtitle}
                </p>
              )}
            </div>

            <div className="mt-8 space-y-3">
            {step.id === "gender" && (
              <>
                {GENDER_OPTIONS.map((option, index) => (
                  <button
                    key={option}
                    onClick={() => setGender(option)}
                    className={`w-full h-12 rounded-xl border text-sm font-['Manrope',sans-serif] transition-all onboarding-option ${
                      gender === option
                        ? "border-[#FF6B4A] bg-[#FFF5F3]"
                        : "border-[#E5E5E5] hover:border-[#FFA94D] hover:bg-[#FFF5F3]"
                    }`}
                    style={{ animationDelay: `${index * 60}ms` }}
                  >
                    {option}
                  </button>
                ))}
              </>
            )}

            {step.id === "skinType" && (
              <>
                {SKIN_TYPE_OPTIONS.map((option, index) => (
                  <button
                    key={option}
                    onClick={() => setSkinType(option)}
                    className={`w-full h-12 rounded-xl border text-sm font-['Manrope',sans-serif] transition-all onboarding-option ${
                      skinType === option
                        ? "border-[#FF6B4A] bg-[#FFF5F3]"
                        : "border-[#E5E5E5] hover:border-[#FFA94D] hover:bg-[#FFF5F3]"
                    }`}
                    style={{ animationDelay: `${index * 60}ms` }}
                  >
                    {option}
                  </button>
                ))}
              </>
            )}

            {step.id === "concerns" && (
              <>
                {CONCERN_OPTIONS.map((option, index) => (
                  <button
                    key={option}
                    onClick={() => toggleMulti(option, skinConcerns, setSkinConcerns)}
                    className={`w-full h-12 rounded-xl border text-sm font-['Manrope',sans-serif] transition-all onboarding-option ${
                      skinConcerns.includes(option)
                        ? "border-[#FF6B4A] bg-[#FFF5F3]"
                        : "border-[#E5E5E5] hover:border-[#FFA94D] hover:bg-[#FFF5F3]"
                    }`}
                    style={{ animationDelay: `${index * 60}ms` }}
                  >
                    {option}
                  </button>
                ))}
              </>
            )}

            {step.id === "goals" && (
              <>
                {GOAL_OPTIONS.map((option, index) => (
                  <button
                    key={option}
                    onClick={() => toggleMulti(option, skinGoals, setSkinGoals)}
                    className={`w-full h-12 rounded-xl border text-sm font-['Manrope',sans-serif] transition-all onboarding-option ${
                      skinGoals.includes(option)
                        ? "border-[#FF6B4A] bg-[#FFF5F3]"
                        : "border-[#E5E5E5] hover:border-[#FFA94D] hover:bg-[#FFF5F3]"
                    }`}
                    style={{ animationDelay: `${index * 60}ms` }}
                  >
                    {option}
                  </button>
                ))}
              </>
            )}

            {step.id === "sensitivity" && (
              <>
                {SENSITIVITY_OPTIONS.map((option, index) => (
                  <button
                    key={option}
                    onClick={() => setSensitivity(option)}
                    className={`w-full h-12 rounded-xl border text-sm font-['Manrope',sans-serif] transition-all onboarding-option ${
                      sensitivity === option
                        ? "border-[#FF6B4A] bg-[#FFF5F3]"
                        : "border-[#E5E5E5] hover:border-[#FFA94D] hover:bg-[#FFF5F3]"
                    }`}
                    style={{ animationDelay: `${index * 60}ms` }}
                  >
                    {option}
                  </button>
                ))}
              </>
            )}
          </div>

            <div className="mt-10 flex items-center justify-between">
            <Button
              onClick={handleBack}
              disabled={stepIndex === 0}
              className="h-10 px-6 bg-white text-[#6B7280] border border-[#E5E5E5] hover:bg-[#F5F5F5] rounded-full font-['Manrope',sans-serif] disabled:opacity-50"
            >
              Back
            </Button>
            <Button
              onClick={handleContinue}
              disabled={!isStepValid()}
              className="h-10 px-10 bg-gradient-to-r from-[#FF6B4A] to-[#FFA94D] hover:opacity-90 text-white rounded-full font-['Manrope',sans-serif] disabled:opacity-60"
            >
              Continue
            </Button>
          </div>
          </div>
        </div>
      </div>
    </div>
  );
}
