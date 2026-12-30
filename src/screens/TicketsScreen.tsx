import React, { useState } from "react";
import { View, Text, ScrollView, Pressable } from "react-native";
import { Plus, Search } from "lucide-react-native";
import TicketCard from "../components/ui/TicketCard";
import Button from "../components/ui/Button";
import { tickets, TicketStatus } from "../constants/mockData";

const FILTERS: { key: TicketStatus | "all"; label: string }[] = [
  { key: "all", label: "All" },
  { key: "open", label: "Open" },
  { key: "in_progress", label: "In progress" },
  { key: "resolved", label: "Resolved" },
  { key: "closed", label: "Closed" },
];

export default function TicketsScreen({
  onNewTicket,
  onOpenTicket,
}: {
  onNewTicket: () => void;
  onOpenTicket: () => void;
}) {
  const [filter, setFilter] = useState<TicketStatus | "all">("all");
  const filtered = filter === "all" ? tickets : tickets.filter((t) => t.status === filter);

  return (
    <View className="flex-1 bg-bg">
      <View className="p-5 gap-4 border-b border-border bg-surface">
        <View className="flex-row items-center justify-between gap-3">
          <View className="flex-1 flex-row items-center gap-2 bg-bg border border-border rounded-xl px-3 py-2.5">
            <Search size={15} color="#8A93A1" />
            <Text className="text-sm text-ink-faint">Search tickets...</Text>
          </View>
          <Button label="New" icon={Plus} onPress={onNewTicket} />
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerClassName="gap-2">
          {FILTERS.map((f) => {
            const isActive = f.key === filter;
            return (
              <Pressable
                key={f.key}
                onPress={() => setFilter(f.key)}
                className={`px-3.5 py-2 rounded-full border ${
                  isActive ? "bg-ink border-ink" : "bg-surface border-border"
                }`}
              >
                <Text className={`text-xs font-medium ${isActive ? "text-white" : "text-ink-soft"}`}>
                  {f.label}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>
      </View>

      <ScrollView contentContainerClassName="p-5 gap-2.5">
        {filtered.map((t) => (
          <TicketCard key={t.id} ticket={t} onPress={onOpenTicket} />
        ))}
        {filtered.length === 0 && (
          <Text className="text-center text-sm text-ink-faint mt-10">
            No tickets match this filter.
          </Text>
        )}
      </ScrollView>
    </View>
  );
}
