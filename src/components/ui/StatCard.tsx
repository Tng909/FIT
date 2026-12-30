import React from "react";
import { View, Text } from "react-native";
import type { LucideIcon } from "lucide-react-native";

interface StatCardProps {
  label: string;
  value: string;
  hint?: string;
  icon: LucideIcon;
  tint: string;
  tintSoft: string;
}

export default function StatCard({ label, value, hint, icon: Icon, tint, tintSoft }: StatCardProps) {
  return (
    <View className="flex-1 min-w-[150px] bg-surface rounded-2xl border border-border p-4 gap-3">
      <View
        style={{ backgroundColor: tintSoft }}
        className="w-9 h-9 rounded-lg items-center justify-center"
      >
        <Icon size={18} color={tint} />
      </View>
      <View>
        <Text className="font-bold text-2xl text-ink">{value}</Text>
        <Text className="font-medium text-xs text-ink-soft mt-0.5">{label}</Text>
      </View>
      {hint ? <Text className="text-xs text-ink-faint">{hint}</Text> : null}
    </View>
  );
}
