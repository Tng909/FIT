import React from "react";
import { View, Text, TextInput } from "react-native";
import { Search, Bell } from "lucide-react-native";

interface HeaderProps {
  title: string;
  showSearch?: boolean;
}

export default function Header({ title, showSearch = false }: HeaderProps) {
  return (
    <View className="flex-row items-center justify-between border-b border-border bg-surface px-5 py-4 gap-4">
      <Text className="font-bold text-xl text-ink">{title}</Text>

      <View className="flex-row items-center gap-3">
        {showSearch && (
          <View className="hidden md:flex flex-row items-center gap-2 bg-bg border border-border rounded-xl px-3 py-2 w-64">
            <Search size={15} color="#8A93A1" />
            <TextInput
              placeholder="Search tickets, people..."
              placeholderTextColor="#8A93A1"
              className="flex-1 text-sm text-ink font-sans"
            />
          </View>
        )}

        <View className="w-9 h-9 rounded-full bg-bg border border-border items-center justify-center">
          <Bell size={16} color="#5B6472" />
        </View>

        <View className="w-9 h-9 rounded-full bg-accent-soft items-center justify-center">
          <Text className="font-semibold text-xs text-accent">HA</Text>
        </View>
      </View>
    </View>
  );
}
