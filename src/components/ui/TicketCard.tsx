import React from "react";
import { View, Text, Pressable } from "react-native";
import { MonitorSmartphone, ChevronRight } from "lucide-react-native";
import type { Ticket } from "../../constants/mockData";
import StatusBadge from "./StatusBadge";
import PriorityTag, { priorityColor } from "./PriorityTag";

export default function TicketCard({
  ticket,
  onPress,
}: {
  ticket: Ticket;
  onPress?: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      className="flex-row bg-surface rounded-2xl border border-border overflow-hidden active:opacity-80"
    >
      <View style={{ backgroundColor: priorityColor(ticket.priority) }} className="w-1" />
      <View className="flex-1 p-4 gap-2">
        <View className="flex-row items-start justify-between gap-3">
          <View className="flex-1 gap-1">
            <Text className="font-mono text-xs text-ink-faint">{ticket.id}</Text>
            <Text className="font-semibold text-sm text-ink" numberOfLines={2}>
              {ticket.title}
            </Text>
          </View>
          <StatusBadge status={ticket.status} />
        </View>

        <View className="flex-row flex-wrap items-center gap-x-3 gap-y-1 mt-1">
          <Text className="text-xs text-ink-soft">
            {ticket.requester} · {ticket.department}
          </Text>
          <PriorityTag priority={ticket.priority} />
          {ticket.remote ? (
            <View className="flex-row items-center gap-1">
              <MonitorSmartphone size={12} color="#2F6FED" />
              <Text className="text-xs text-accent font-medium">Remote</Text>
            </View>
          ) : null}
        </View>

        <View className="flex-row items-center justify-between mt-1">
          <Text className="text-xs text-ink-faint">{ticket.updatedAgo}</Text>
          <ChevronRight size={16} color="#8A93A1" />
        </View>
      </View>
    </Pressable>
  );
}
