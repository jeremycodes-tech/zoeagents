import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { useAuth } from "@/hooks/useAuth";
import Landing from "./Landing";

export default function Home() {
  const navigate = useNavigate();
  const { user, isLoading } = useAuth();
  const [showLanding, setShowLanding] = useState(false);

  useEffect(() => {
    if (!isLoading) {
      if (user) {
        navigate("/dashboard", { replace: true });
      } else {
        queueMicrotask(() => setShowLanding(true));
      }
    }
  }, [user, isLoading, navigate]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[var(--color-bg-primary)] flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-[var(--color-teal)] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (showLanding) {
    return <Landing />;
  }

  return (
    <div className="min-h-screen bg-[var(--color-bg-primary)] flex items-center justify-center">
      <div className="w-8 h-8 border-2 border-[var(--color-teal)] border-t-transparent rounded-full animate-spin" />
    </div>
  );
}
