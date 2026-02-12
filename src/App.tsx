// src/App.tsx
import { useState } from "react";
import { RegistrationScreen, type RegistrationData } from "./components/RegistrationScreen";
import { OnboardingScreen, type OnboardingData } from "./components/OnboardingScreen";
import { WebSkinScan } from "./components/WebSkinScan";
import { WebResultsScreen } from "./components/WebResultsScreen";
import { WebDashboard } from "./components/WebDashboard";
import { PaymentScreen, type PaymentSelection } from "./components/PaymentScreen";
import { fakeBackend } from "./services/fakeBackend";

type Screen =
  | "register"
  | "onboarding"
  | "web-scan"
  | "payment"
  | "web-results"
  | "web-dashboard";

export interface ConsultationData {
  registration?: RegistrationData;
  onboarding?: OnboardingData;
  payment?: PaymentSelection;
  fullName: string;
  email: string;
  gender?: string;
  skinType?: string;
  skinConcerns?: string[];
  skinGoals?: string[];
  sensitivity?: string;
  [key: string]: any;
}

export default function App() {
  // Logs para validar LIQA (los puedes quitar cuando quieras)
  console.log("🔍 LIQA URL:", import.meta.env.VITE_LIQA_SOURCE_URL);
  console.log("🔍 LIQA KEY:", import.meta.env.VITE_LIQA_LICENSE_KEY);

  const [currentScreen, setCurrentScreen] = useState<Screen>(
    "register"
  );
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [consultationData, setConsultationData] =
    useState<ConsultationData | null>(null);
  const [registrationData, setRegistrationData] =
    useState<RegistrationData | null>(null);

  const [initialDashboardTab, setInitialDashboardTab] = useState<
    "chat" | "progress" | "routines" | "profile"
  >("chat");

  // ==============================
  // Handlers
  // ==============================
  const handleOnboardingComplete = async (data: OnboardingData) => {
    try {
      // Si existe fakeBackend.saveConsultation lo usamos
      if (typeof fakeBackend.saveConsultation === "function") {
        const saved = await fakeBackend.saveConsultation({
          registration: registrationData,
          onboarding: data,
          fullName: registrationData?.fullName ?? "Bloom User",
          email: registrationData?.email ?? "user@example.com",
          gender: data.gender,
          skinType: data.skinType,
          skinConcerns: data.skinConcerns,
          skinGoals: data.skinGoals,
          sensitivity: data.sensitivity,
        });
        setConsultationData(saved as ConsultationData);
      } else {
        console.warn(
          "[Bloom] fakeBackend.saveConsultation no existe, usando datos en memoria"
        );
        // aseguramos un id mínimo para que el dashboard funcione
        const withId = {
          registration: registrationData,
          onboarding: data,
          fullName: registrationData?.fullName ?? "Bloom User",
          email: registrationData?.email ?? "user@example.com",
          gender: data.gender,
          skinType: data.skinType,
          skinConcerns: data.skinConcerns,
          skinGoals: data.skinGoals,
          sensitivity: data.sensitivity,
          id: (crypto as any)?.randomUUID?.() ?? Date.now().toString(),
        };
        setConsultationData(withId as ConsultationData);
      }
    } catch (error) {
      console.error("Error saving consultation in fakeBackend:", error);
      // fallback: al menos seguimos con los datos del formulario
      const withId = {
        registration: registrationData,
        onboarding: data,
        fullName: registrationData?.fullName ?? "Bloom User",
        email: registrationData?.email ?? "user@example.com",
        gender: data.gender,
        skinType: data.skinType,
        skinConcerns: data.skinConcerns,
        skinGoals: data.skinGoals,
        sensitivity: data.sensitivity,
        id: (crypto as any)?.randomUUID?.() ?? Date.now().toString(),
      };
      setConsultationData(withId as ConsultationData);
    }

    setCurrentScreen("web-scan");
  };

  const handleScanComplete = async (
    imageData: string,
    source: "camera" | "upload" = "upload"
  ) => {
    setCapturedImage(imageData);

    const consultationId = (consultationData as any)?.id;

    try {
      if (typeof fakeBackend.saveScan === "function") {
        await fakeBackend.saveScan({
          imageData,
          source,
          consultationId,
        });
      } else {
        console.warn(
          "[Bloom] fakeBackend.saveScan no existe, omitiendo guardado de scan"
        );
      }
    } catch (error) {
      console.error("Error saving scan in fakeBackend:", error);
    } finally {
      setCurrentScreen("payment");
    }
  };

  const handleViewDashboard = (
    initialTab:
      | "chat"
      | "progress"
      | "routines"
      | "profile" = "chat"
  ) => {
    setCurrentScreen("web-dashboard");
    setInitialDashboardTab(initialTab);
  };

  const handleViewResults = () => {
    setCurrentScreen("web-results");
  };

  // ============== NAV ==============
  switch (currentScreen) {
    case "register":
      return (
        <RegistrationScreen
          onComplete={(data) => {
            setRegistrationData(data);
            setCurrentScreen("onboarding");
          }}
        />
      );

    case "onboarding":
      return (
        <OnboardingScreen
          onComplete={(data) => {
            handleOnboardingComplete(data);
          }}
        />
      );

    case "web-scan":
      return (
        <WebSkinScan
          onComplete={handleScanComplete}
        />
      );

    case "payment":
      return (
        <PaymentScreen
          onComplete={(selection) => {
            setConsultationData((prev) =>
              prev
                ? {
                    ...prev,
                    payment: selection,
                  }
                : {
                    fullName: registrationData?.fullName ?? "Bloom User",
                    email: registrationData?.email ?? "user@example.com",
                    payment: selection,
                  }
            );
            setCurrentScreen("web-results");
          }}
        />
      );

    case "web-results":
      return (
        <WebResultsScreen
          capturedImage={capturedImage}
          onViewDashboard={() => handleViewDashboard("progress")}
        />
      );

    case "web-dashboard":
      return (
        <WebDashboard
          onViewResults={handleViewResults}
          userInfo={consultationData ?? undefined}
          initialTab={initialDashboardTab}
          onBackToHome={() => setCurrentScreen("register")}
          onTakeNewScan={() => setCurrentScreen("web-scan")}
        />
      );

    default:
      return null;
  }
}
