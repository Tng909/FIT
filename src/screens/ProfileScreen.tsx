import React from "react";
import { View, Text, ScrollView, Pressable } from "react-native";
import {
  User,
  Bell,
  Moon,
  HelpCircle,
  ShieldCheck,
  ChevronRight,
  LogOut,
} from "lucide-react-native";

const MENU = [
  { icon: User, label: "Account details", hint: "Name, department, contact" },
  { icon: Bell, label: "Notifications", hint: "Email and push preferences" },
  { icon: Moon, label: "Appearance", hint: "Light" },
  { icon: ShieldCheck, label: "Privacy & security", hint: "Password, sessions" },
  { icon: HelpCircle, label: "Help & support", hint: "FAQs, contact IT" },
];

export default function ProfileScreen() {
  return (
    <ScrollView className="flex-1 bg-bg" contentContainerClassName="p-5 gap-5">
      <View className="bg-surface rounded-2xl border border-border p-5 flex-row items-center gap-4">
        <View className="w-14 h-14 rounded-full bg-accent-soft items-center justify-center">
          <Text className="font-bold text-lg text-accent">HA</Text>
        </View>
        <View className="flex-1">
          <Text className="font-semibold text-base text-ink">Nguyen Minh Anh</Text>
          <Text className="text-xs text-ink-soft mt-0.5">Finance · Client account</Text>
        </View>
      </View>

      <View className="bg-surface rounded-2xl border border-border overflow-hidden">
        {MENU.map((item, idx) => {
          const Icon = item.icon;
          return (
            <Pressable
              key={item.label}
              className={`flex-row items-center gap-3 px-4 py-4 ${
                idx !== MENU.length - 1 ? "border-b border-border" : ""
              }`}
            >
              <View className="w-9 h-9 rounded-lg bg-bg items-center justify-center">
                <Icon size={16} color="#5B6472" />
              </View>
              <View className="flex-1">
                <Text className="font-medium text-sm text-ink">{item.label}</Text>
                <Text className="text-xs text-ink-faint">{item.hint}</Text>
              </View>
              <ChevronRight size={16} color="#8A93A1" />
            </Pressable>
          );
        })}
      </View>

      <Pressable className="flex-row items-center justify-center gap-2 bg-danger-soft rounded-2xl py-3.5">
        <LogOut size={16} color="#D23B3B" />
        <Text className="font-semibold text-sm text-danger">Sign out</Text>
      </Pressable>
    </ScrollView>
  );
}
