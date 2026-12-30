import React from "react";
import { View, Text, Pressable } from "react-native";
import { NAV_ITEMS, Route } from "../../constants/navigation";

interface BottomTabBarProps {
  active: Route;
  onNavigate: (route: Route) => void;
}

export default function BottomTabBar({ active, onNavigate }: BottomTabBarProps) {
  return (
    <View className="flex-row bg-surface border-t border-border px-2 pt-2 pb-6">
      {NAV_ITEMS.map((item) => {
        const isActive = item.route === active;
        const Icon = item.icon;
        return (
          <Pressable
            key={item.route}
            onPress={() => onNavigate(item.route)}
            className="flex-1 items-center gap-1 py-1"
          >
            <Icon size={20} color={isActive ? "#2F6FED" : "#8A93A1"} />
            <Text
              className={`text-[11px] font-medium ${
                isActive ? "text-accent" : "text-ink-faint"
              }`}
            >
              {item.label === "Remote support" ? "Remote" : item.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}
