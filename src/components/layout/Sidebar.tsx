import React from "react";
import { View, Text, Pressable } from "react-native";
import { Wrench, LogOut } from "lucide-react-native";
import { NAV_ITEMS, Route } from "../../constants/navigation";

interface SidebarProps {
  active: Route;
  onNavigate: (route: Route) => void;
  collapsed?: boolean;
}

export default function Sidebar({ active, onNavigate, collapsed = false }: SidebarProps) {
  return (
    <View
      className={`bg-panel h-full py-6 ${collapsed ? "w-[76px] items-center" : "w-[232px]"}`}
    >
      <View className={`flex-row items-center gap-2 mb-8 ${collapsed ? "" : "px-5"}`}>
        <View className="w-8 h-8 rounded-lg bg-accent items-center justify-center">
          <Wrench size={16} color="#FFFFFF" />
        </View>
        {!collapsed && <Text className="font-bold text-base text-white">FIT</Text>}
      </View>

      <View className={`flex-1 gap-1 ${collapsed ? "items-center" : "px-3"}`}>
        {NAV_ITEMS.map((item) => {
          const isActive = item.route === active;
          const Icon = item.icon;
          return (
            <Pressable
              key={item.route}
              onPress={() => onNavigate(item.route)}
              className={`flex-row items-center gap-3 rounded-xl py-2.5 ${
                collapsed ? "w-12 justify-center" : "px-3"
              } ${isActive ? "bg-panel-soft" : ""}`}
            >
              <Icon size={18} color={isActive ? "#FFFFFF" : "#8A93A1"} />
              {!collapsed && (
                <Text
                  className={`font-medium text-sm ${
                    isActive ? "text-white" : "text-panel-ink"
                  }`}
                >
                  {item.label}
                </Text>
              )}
            </Pressable>
          );
        })}
      </View>

      <Pressable
        className={`flex-row items-center gap-3 rounded-xl py-2.5 ${
          collapsed ? "w-12 justify-center self-center" : "px-3 mx-3"
        }`}
      >
        <LogOut size={18} color="#8A93A1" />
        {!collapsed && <Text className="font-medium text-sm text-panel-ink">Sign out</Text>}
      </Pressable>
    </View>
  );
}
