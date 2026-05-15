interface StatusBadgeProps {
  status: "active" | "due_soon" | "expired" | "renewed";
}

const statusConfig = {
  active: {
    bg: "rgba(74, 124, 111, 0.12)",
    text: "#4A7C6F",
    label: "Active",
  },
  due_soon: {
    bg: "rgba(212, 168, 67, 0.12)",
    text: "#D4A843",
    label: "Due Soon",
  },
  expired: {
    bg: "rgba(196, 91, 74, 0.12)",
    text: "#C45B4A",
    label: "Expired",
  },
  renewed: {
    bg: "rgba(74, 124, 111, 0.12)",
    text: "#4A7C6F",
    label: "Renewed",
  },
};

export default function StatusBadge({ status }: StatusBadgeProps) {
  const config = statusConfig[status];
  return (
    <span
      className="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-medium"
      style={{ backgroundColor: config.bg, color: config.text }}
    >
      {config.label}
    </span>
  );
}
