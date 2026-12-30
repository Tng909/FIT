import React from "react";
import { View, useWindowDimensions } from "react-native";
import Sidebar from "./Sidebar";
import BottomTabBar from "./BottomTabBar";
import Header from "./Header";
import { Route, ROUTE_TITLES } from "../../constants/navigation";

interface AppShellProps {
  active: Route;
  onNavigate: (route: Route) => void;
  children: React.ReactNode;
}

export default function AppShell({ active, onNavigate, children }: AppShellProps) {
  const { width } = useWindowDimensions();
  const isMobile = width < 768;
  const isTablet = width >= 768 && width < 1024;

  if (isMobile) {
    return (
      <View className="flex-1 bg-bg">
        <Header title={ROUTE_TITLES[active]} />
        <View className="flex-1">{children}</View>
        <BottomTabBar active={active} onNavigate={onNavigate} />
      </View>
    );
  }

  return (
    <View className="flex-1 flex-row bg-bg">
      <Sidebar active={active} onNavigate={onNavigate} collapsed={isTablet} />
      <View className="flex-1">
        <Header title={ROUTE_TITLES[active]} showSearch />
        <View className="flex-1">{children}</View>
      </View>
    </View>
  );
}
