import { LayoutDashboard, Ticket, MonitorSmartphone, UserCircle } from "lucide-react-native";

export type Route = "dashboard" | "tickets" | "remote" | "profile";

export const NAV_ITEMS: { route: Route; label: string; icon: typeof Ticket }[] = [
  { route: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { route: "tickets", label: "Tickets", icon: Ticket },
  { route: "remote", label: "Remote support", icon: MonitorSmartphone },
  { route: "profile", label: "Profile", icon: UserCircle },
];

export const ROUTE_TITLES: Record<Route, string> = {
  dashboard: "Dashboard",
  tickets: "Tickets",
  remote: "Remote support",
  profile: "Profile",
};
