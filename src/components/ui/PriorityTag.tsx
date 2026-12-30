import React from "react";
import { View, Text } from "react-native";
import type { TicketPriority } from "../../constants/mockData";

const CONFIG: Record<TicketPriority, { label: string; hex: string }> = {
  low: { label: "Low", hex: "#8A93A1" },
  medium: { label: "Medium", hex: "#2F6FED" },
  high: { label: "High", hex: "#C27803" },
  urgent: { label: "Urgent", hex: "#D23B3B" },
};

export function priorityColor(priority: TicketPriority) {
  return CONFIG[priority].hex;
}

export default function PriorityTag({ priority }: { priority: TicketPriority }) {
  const c = CONFIG[priority];
  return (
    <View className="flex-row items-center gap-1.5">
      <View style={{ backgroundColor: c.hex }} className="w-1.5 h-1.5 rounded-full" />
      <Text className="font-medium text-xs text-ink-soft">{c.label}</Text>
    </View>
  );
}
