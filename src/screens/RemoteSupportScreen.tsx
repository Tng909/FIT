import React from "react";
import { View, Text, ScrollView } from "react-native";
import { MonitorSmartphone, Radio } from "lucide-react-native";
import Button from "../components/ui/Button";
import { remoteSessions } from "../constants/mockData";

const STATUS_LABEL: Record<string, { label: string; bg: string; text: string }> = {
  scheduled: { label: "Scheduled", bg: "bg-info-soft", text: "text-info" },
  live: { label: "Live now", bg: "bg-danger-soft", text: "text-danger" },
  ended: { label: "Ended", bg: "bg-bg", text: "text-ink-faint" },
};

export default function RemoteSupportScreen() {
  return (
    <ScrollView className="flex-1 bg-bg" contentContainerClassName="p-5 gap-5">
      <View className="bg-panel rounded-2xl p-5 flex-row items-center gap-4">
        <View className="w-12 h-12 rounded-xl bg-panel-soft items-center justify-center">
          <MonitorSmartphone size={22} color="#FFFFFF" />
        </View>
        <View className="flex-1 gap-0.5">
          <Text className="font-semibold text-base text-white">Remote support sessions</Text>
          <Text className="text-xs text-panel-ink">
            Secure screen-sharing sessions linked to open tickets
          </Text>
        </View>
      </View>

      <View className="gap-3">
        {remoteSessions.map((s) => {
          const status = STATUS_LABEL[s.status];
          return (
            <View key={s.id} className="bg-surface rounded-2xl border border-border p-4 gap-3">
              <View className="flex-row items-start justify-between gap-3">
                <View className="flex-1 gap-1">
                  <Text className="font-mono text-xs text-ink-faint">{s.id}</Text>
                  <Text className="font-semibold text-sm text-ink">{s.title}</Text>
                </View>
                <View className={`flex-row items-center gap-1 rounded-full px-2.5 py-1 ${status.bg}`}>
                  {s.status === "live" && <Radio size={10} color="#D23B3B" />}
                  <Text className={`text-xs font-medium ${status.text}`}>{status.label}</Text>
                </View>
              </View>

              <Text className="text-xs text-ink-soft">
                {s.requester} · Technician: {s.technician}
              </Text>
              <Text className="text-xs text-ink-faint">{s.scheduled}</Text>

              <Button
                label={s.status === "live" ? "Join session" : s.status === "scheduled" ? "View details" : "View summary"}
                variant={s.status === "live" ? "primary" : "secondary"}
              />
            </View>
          );
        })}
      </View>
    </ScrollView>
  );
}
