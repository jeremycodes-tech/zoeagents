import { useNavigate } from "react-router";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[var(--color-bg-primary)] flex items-center justify-center px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <p className="text-6xl font-bold text-[var(--color-navy)]">404</p>
        <h1 className="mt-4 text-xl font-semibold text-[var(--color-text-primary)]">
          Page Not Found
        </h1>
        <p className="mt-2 text-sm text-[var(--color-text-secondary)]">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <button
          onClick={() => navigate("/dashboard")}
          className="mt-6 h-12 px-6 bg-[var(--color-navy)] text-white text-sm font-semibold rounded-xl hover:bg-[var(--color-navy-light)] transition-colors flex items-center gap-2 mx-auto active:scale-[0.97]"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Dashboard
        </button>
      </motion.div>
    </div>
  );
}
