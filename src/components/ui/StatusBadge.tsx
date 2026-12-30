import React from "react";
import { View, Text } from "react-native";
import { Circle, Clock, CheckCircle2, Archive } from "lucide-react-native";
import type { TicketStatus } from "../../constants/mockData";

const CONFIG: Record<
  TicketStatus,
  { label: string; bg: string; text: string; hex: string; icon: typeof Circle }
> = {
  open: { label: "Open", bg: "bg-info-soft", text: "text-info", hex: "#2F6FED", icon: Circle },
  in_progress: {
    label: "In progress",
    bg: "bg-warning-soft",
    text: "text-warning",
    hex: "#C27803",
    icon: Clock,
  },
  resolved: {
    label: "Resolved",
    bg: "bg-success-soft",
    text: "text-success",
    hex: "#1B8A5A",
    icon: CheckCircle2,
  },
  closed: {
    label: "Closed",
    bg: "bg-bg",
    text: "text-ink-faint",
    hex: "#8A93A1",
    icon: Archive,
  },
};

export default function StatusBadge({ status }: { status: TicketStatus }) {
  const c = CONFIG[status];
  const Icon = c.icon;
  return (
    <View className={`flex-row items-center gap-1 rounded-full px-2.5 py-1 ${c.bg}`}>
      <Icon size={12} color={c.hex} />
      <Text className={`font-medium text-xs ${c.text}`}>{c.label}</Text>
    </View>
  );
}
