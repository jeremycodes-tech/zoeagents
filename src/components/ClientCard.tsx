import { ChevronRight, User } from "lucide-react";
import { useNavigate } from "react-router";
import StatusBadge from "./StatusBadge";
import type { Client } from "@db/schema";

interface ClientCardProps {
  client: Client;
}

export default function ClientCard({ client }: ClientCardProps) {
  const navigate = useNavigate();

  const getDaysUntilExpiry = () => {
    const now = new Date();
    const expiry = new Date(client.expiryDate);
    const diffTime = expiry.getTime() - now.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const getSubtitle = () => {
    const days = getDaysUntilExpiry();
    if (client.status === "renewed") {
      return `${client.insuranceType} Policy • Renewed`;
    }
    if (client.status === "expired") {
      return `${client.insuranceType} Policy • Expired`;
    }
    if (days <= 30 && days > 0) {
      return `${client.insuranceType} Policy • Expires in ${days} days`;
    }
    return `${client.insuranceType} Policy • ${client.policyNumber || "N/A"}`;
  };

  return (
    <button
      onClick={() => navigate(`/clients/${client.id}`)}
      className="w-full flex items-center gap-3 p-3 bg-white rounded-xl border border-[var(--color-border)] shadow-soft hover:shadow-card transition-all active:scale-[0.98] text-left"
    >
      <div className="w-10 h-10 rounded-full bg-[var(--color-navy-light)] flex items-center justify-center flex-shrink-0">
        <User className="w-5 h-5 text-white" />
      </div>

      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-[var(--color-text-primary)] truncate">
          {client.fullName}
        </p>
        <p className="text-[11px] text-[var(--color-text-secondary)] truncate">
          {getSubtitle()}
        </p>
      </div>

      <div className="flex items-center gap-2 flex-shrink-0">
        <StatusBadge status={client.status as "active" | "due_soon" | "expired" | "renewed"} />
        <ChevronRight className="w-4 h-4 text-[var(--color-text-muted)]" />
      </div>
    </button>
  );
}
