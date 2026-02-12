import { useState } from "react";
import { Button } from "./ui/button";
import { CheckCircle2 } from "lucide-react";
import bloomLogo from "figma:asset/73a8a80abf64277705c5d856c147464ec33b1a04.png";

export type PaymentPlanId = "one_time" | "monthly" | "annual";

export interface PaymentSelection {
  planId: PaymentPlanId;
  label: string;
  price: string;
}

interface PaymentScreenProps {
  onComplete: (selection: PaymentSelection) => void;
}

const PLANS: PaymentSelection[] = [
  {
    planId: "one_time",
    label: "Single scan",
    price: "$15",
  },
  {
    planId: "monthly",
    label: "Monthly plan",
    price: "$20 / month",
  },
  {
    planId: "annual",
    label: "Annual plan",
    price: "$99.99 / year",
  },
];

export function PaymentScreen({ onComplete }: PaymentScreenProps) {
  const [selected, setSelected] = useState<PaymentPlanId>("one_time");

  const handleContinue = () => {
    const plan = PLANS.find((item) => item.planId === selected);
    if (!plan) return;
    onComplete(plan);
  };

  return (
    <div className="min-h-screen bg-[#F5F5F5] flex flex-col">
      <div className="bg-white border-b border-[#E5E5E5] px-8 py-6">
        <div className="max-w-5xl mx-auto flex items-start justify-between">
          <div>
            <h1
              className="text-[#18212D] font-['Manrope',sans-serif]"
              style={{ fontSize: "32px", lineHeight: "40px" }}
            >
              Choose your plan
            </h1>
            <p className="text-[#6B7280] mt-2 font-['Manrope',sans-serif]">
              One secure payment before we deliver your report.
            </p>
          </div>
          <img src={bloomLogo} alt="Bloom" className="h-12" />
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-3xl bg-white rounded-2xl border border-[#E5E5E5] p-8 shadow-sm">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {PLANS.map((plan) => (
              <button
                key={plan.planId}
                onClick={() => setSelected(plan.planId)}
                className={`w-full rounded-2xl border p-5 text-left transition-all ${
                  selected === plan.planId
                    ? "border-[#FF6B4A] bg-[#FFF5F3] shadow-md"
                    : "border-[#E5E5E5] hover:border-[#FFA94D]"
                }`}
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-[#18212D] font-['Manrope',sans-serif] text-base">
                    {plan.label}
                  </h3>
                  {selected === plan.planId && (
                    <CheckCircle2 className="w-5 h-5 text-[#FF6B4A]" />
                  )}
                </div>
                <div className="text-2xl text-[#18212D] mt-3 font-['Manrope',sans-serif]">
                  {plan.price}
                </div>
                <p className="text-xs text-[#6B7280] mt-2 font-['Manrope',sans-serif]">
                  No payment integration yet. This is a mock checkout.
                </p>
              </button>
            ))}
          </div>

          <div className="mt-10 flex items-center justify-end">
            <Button
              onClick={handleContinue}
              className="h-12 px-10 bg-gradient-to-r from-[#FF6B4A] to-[#FFA94D] hover:opacity-90 text-white rounded-full font-['Manrope',sans-serif]"
            >
              Continue to report
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
