import { StatusBar } from "expo-status-bar";
import React, { useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";

import AppShell from "@/components/layout/AppShell";
import { Route } from "@/constants/navigation";
import DashboardScreen from "@/screens/DashboardScreen";
import LoginScreen from "@/screens/LoginScreen";
import NewTicketScreen from "@/screens/NewTicketScreen";
import ProfileScreen from "@/screens/ProfileScreen";
import RemoteSupportScreen from "@/screens/RemoteSupportScreen";
import TicketDetailScreen from "@/screens/TicketDetailScreen";
import TicketsScreen from "@/screens/TicketsScreen";

type View = Route | "newTicket" | "ticketDetail";

export default function HomeRoute() {
  const [isSignedIn, setIsSignedIn] = useState(false);
  const [view, setView] = useState<View>("dashboard");

  if (!isSignedIn) {
    return (
      <SafeAreaView className="flex-1 bg-panel" edges={["top", "left", "right"]}>
        <StatusBar style="light" />
        <LoginScreen onSignIn={() => setIsSignedIn(true)} />
      </SafeAreaView>
    );
  }

  // navigate() keeps the active tab in the Sidebar/BottomTabBar in sync even
  // when the visible screen is a sub-view like "newTicket" or "ticketDetail"
  const activeTab: Route =
    view === "newTicket" || view === "ticketDetail" ? "tickets" : view;

  const renderScreen = () => {
    switch (view) {
      case "dashboard":
        return <DashboardScreen onNewTicket={() => setView("newTicket")} />;
      case "tickets":
        return (
          <TicketsScreen
            onNewTicket={() => setView("newTicket")}
            onOpenTicket={() => setView("ticketDetail")}
          />
        );
      case "ticketDetail":
        return <TicketDetailScreen onBack={() => setView("tickets")} />;
      case "newTicket":
        return <NewTicketScreen onBack={() => setView("tickets")} />;
      case "remote":
        return <RemoteSupportScreen />;
      case "profile":
        return <ProfileScreen />;
      default:
        return <DashboardScreen onNewTicket={() => setView("newTicket")} />;
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-bg" edges={["top", "left", "right"]}>
      <StatusBar style="dark" />
      <AppShell active={activeTab} onNavigate={(route) => setView(route)}>
        {renderScreen()}
      </AppShell>
    </SafeAreaView>
  );
}
