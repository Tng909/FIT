export type TicketStatus = "open" | "in_progress" | "resolved" | "closed";
export type TicketPriority = "low" | "medium" | "high" | "urgent";

export interface Ticket {
  id: string;
  title: string;
  requester: string;
  department: string;
  category: string;
  status: TicketStatus;
  priority: TicketPriority;
  remote: boolean;
  updatedAgo: string;
}

export const tickets: Ticket[] = [
  {
    id: "FIT-1042",
    title: "Can't connect to office VPN from home",
    requester: "Nguyen Minh Anh",
    department: "Finance",
    category: "Network",
    status: "in_progress",
    priority: "high",
    remote: true,
    updatedAgo: "12m ago",
  },
  {
    id: "FIT-1041",
    title: "Outlook stuck on \"loading profile\"",
    requester: "Tran Bao Long",
    department: "Sales",
    category: "Software",
    status: "open",
    priority: "medium",
    remote: false,
    updatedAgo: "41m ago",
  },
  {
    id: "FIT-1039",
    title: "Second monitor not detected after dock update",
    requester: "Le Thi Hoa",
    department: "Design",
    category: "Hardware",
    status: "open",
    priority: "low",
    remote: false,
    updatedAgo: "1h ago",
  },
  {
    id: "FIT-1035",
    title: "Need admin rights to install Figma",
    requester: "Pham Quoc Khanh",
    department: "Design",
    category: "Account",
    status: "resolved",
    priority: "low",
    remote: false,
    updatedAgo: "3h ago",
  },
  {
    id: "FIT-1031",
    title: "Production laptop blue-screens on wake",
    requester: "Do Thu Trang",
    department: "Engineering",
    category: "Hardware",
    status: "in_progress",
    priority: "urgent",
    remote: true,
    updatedAgo: "5h ago",
  },
  {
    id: "FIT-1027",
    title: "Shared drive permissions missing for new hire",
    requester: "Vo Hoang Nam",
    department: "HR",
    category: "Account",
    status: "closed",
    priority: "medium",
    remote: false,
    updatedAgo: "yesterday",
  },
];

export const remoteSessions = [
  {
    id: "FIT-1042",
    title: "Can't connect to office VPN from home",
    requester: "Nguyen Minh Anh",
    technician: "Hai — IT Support",
    scheduled: "Today, 3:30 PM",
    status: "scheduled" as const,
  },
  {
    id: "FIT-1031",
    title: "Production laptop blue-screens on wake",
    requester: "Do Thu Trang",
    technician: "Minh — IT Support",
    scheduled: "In progress — started 14m ago",
    status: "live" as const,
  },
  {
    id: "FIT-1018",
    title: "Set up second display for home office",
    requester: "Bui Anh Tuan",
    technician: "Hai — IT Support",
    scheduled: "Yesterday, 10:00 AM",
    status: "ended" as const,
  },
];
